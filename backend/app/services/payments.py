"""Stripe Checkout. We never see or store card data."""
from __future__ import annotations

import time

import stripe
from flask import current_app

from ..extensions import db
from ..models import Booking
from . import bookings as booking_service

STRIPE_SESSION_SECONDS = 30 * 60  # Stripe's minimum; shorter than our date hold


def payments_mode() -> str:
    return "stripe" if current_app.config["STRIPE_SECRET_KEY"] else "mock"


def start_checkout(booking: Booking) -> str:
    """Return the URL the customer should be sent to in order to pay."""
    cfg = current_app.config
    confirmation_url = f"{cfg['FRONTEND_URL']}/booking/confirmation?ref={booking.reference}"

    if payments_mode() == "mock":
        # Development only (config.validate refuses this in production).
        current_app.logger.warning("MOCK payment: confirming %s without charging", booking.reference)
        booking_service.confirm_booking(booking)
        return confirmation_url

    session = stripe.checkout.Session.create(
        api_key=cfg["STRIPE_SECRET_KEY"],
        mode="payment",
        client_reference_id=booking.reference,
        metadata={"booking_reference": booking.reference},
        expires_at=int(time.time()) + STRIPE_SESSION_SECONDS,
        # Bank debits settle days later, long after our 35-minute date hold,
        # so the dates could go to someone else before the money arrives.
        excluded_payment_method_types=["us_bank_account"],
        line_items=[
            {
                "quantity": 1,
                "price_data": {
                    "currency": "usd",
                    "unit_amount": int(booking.deposit_due * 100),
                    "product_data": {
                        "name": f"Booking deposit: {booking.camper.name}",
                        "description": (
                            f"{booking.start_date:%b %-d, %Y} to {booking.end_date:%b %-d, %Y} "
                            f"({booking.days} nights). Booking {booking.reference}."
                        ),
                    },
                },
            }
        ],
        success_url=confirmation_url,
        cancel_url=f"{cfg['FRONTEND_URL']}/fleet/{booking.camper.slug}?cancelled=1",
    )
    booking.stripe_session_id = session.id
    db.session.commit()
    return session.url


def parse_webhook(payload: bytes, signature: str | None):
    """Verify the Stripe signature; raises if it doesn't match."""
    return stripe.Webhook.construct_event(
        payload, signature or "", current_app.config["STRIPE_WEBHOOK_SECRET"]
    )


def refund_deposit(booking: Booking, amount=None) -> bool:
    """Refund the deposit paid through Stripe Checkout, in full or `amount`
    (a Decimal) of it. Returns True when the refund was made (or simulated in
    development, or there was nothing to refund)."""
    cfg = current_app.config
    if amount is not None and amount <= 0:
        return True
    if payments_mode() == "mock":
        current_app.logger.warning("MOCK payment: refund of %s for %s simulated", amount or "deposit", booking.reference)
        return True
    if not booking.stripe_session_id:
        return False
    try:
        session = stripe.checkout.Session.retrieve(booking.stripe_session_id, api_key=cfg["STRIPE_SECRET_KEY"])
        if not session.payment_intent:
            return False
        extra = {"amount": int(amount * 100)} if amount is not None and amount < booking.deposit_due else {}
        stripe.Refund.create(payment_intent=session.payment_intent, api_key=cfg["STRIPE_SECRET_KEY"], **extra)
        return True
    except stripe.StripeError:
        # The booking stays cancelled; the owner refunds by hand in Stripe.
        current_app.logger.exception("Refund failed for %s", booking.reference)
        return False
