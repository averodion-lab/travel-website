/** Preview mode: the site runs with no backend (a static build for showing the
 *  site before the booking system is online). The whole booking flow can be
 *  clicked through, but nothing is saved, charged or sent anywhere.
 *  Turn it on with NEXT_PUBLIC_BOOKING_MODE=preview (see `npm run build:preview`). */
import type { AddonLine, Camper, ParksResponse, QuoteResponse, TransportLine } from "./api";

export const PREVIEW = process.env.NEXT_PUBLIC_BOOKING_MODE === "preview";

// Copy of the trailer as the API returns it (backend/app/seed_data.py).
// Keep the two in sync when the trailer's details or prices change.
export const PREVIEW_TRAILER: Camper = {
  "amenities": [
    "King bedroom with closet",
    "Two hide-a-bed sofas",
    "Theater seating",
    "Electric fireplace",
    "Entertainment center with TV",
    "Front kitchen",
    "Residential refrigerator",
    "Gas range and oven",
    "Microwave",
    "Walk-in pantry",
    "Double-sink bathroom",
    "Glass-door shower",
    "Four slide-outs",
    "Air conditioning and furnace",
    "Power awnings",
    "Outside shower",
    "Outdoor speakers",
    "Pass-through storage",
    "Bedding and towels",
    "Cookware and dishes",
    "Washer",
    "Dryer",
    "Hair dryer",
    "Starlink high-speed internet",
    "Pet friendly"
  ],
  "class_type": "Luxury Fifth Wheel",
  "cleaning_fee": "120.00",
  "daily_rate": "299.00",
  "description": "A 2026 Keystone Montana 3795FK: a 40 ft fifth wheel that sleeps six. Four slide-outs open into a real home, with a raised front kitchen, theater seating, a fireplace and a private king bedroom. Two-zone air conditioning, 50 amp service and 70 gallons of fresh water. Three ways to get it:\n- Tow it with your own truck\n- Rent ours\n- We deliver it, level it and hook everything up, so you arrive to a home that is ready",
  "featured": true,
  "gallery": [
    "/images/montana/exterior.jpg",
    "/images/montana/living-1.jpg",
    "/images/montana/kitchen.jpg",
    "/images/montana/bedroom-1.jpg",
    "/images/montana/living-2.jpg",
    "/images/montana/fridge.jpg",
    "/images/montana/stove-oven.jpg",
    "/images/montana/bedroom-2.jpg",
    "/images/montana/bathroom-1.jpg",
    "/images/montana/entertainment-center.jpg",
    "/images/montana/fireplace.jpg",
    "/images/montana/bathroom-2.jpg",
    "/images/montana/pantry.jpg",
    "/images/montana/bedroom-closet.jpg",
    "/images/montana/campside.jpg",
    "/images/montana/off-campside.jpg",
    "/images/montana/pass-through-storage.jpg",
    "/images/montana/floorplan.jpg"
  ],
  "hitch_type": "Fifth wheel; one-ton truck, 6,000 lb+ (17,070 lb GVWR). Delivery available.",
  "hookups": "Full hookups: 50 amp electric, water, sewer. 70 gal fresh water tank.",
  "id": 7,
  "image_url": "/images/montana/exterior.jpg",
  "layout": "Front kitchen, central living room, king bedroom",
  "length_ft": 39.9,
  "min_nights": 2,
  "name": "The Montana",
  "security_deposit": "2000.00",
  "sleeps": 6,
  "slug": "montana",
  "tagline": "Forty feet of residential comfort, parked wherever the view is best.",
  "towing_weight_lbs": 13870
};

// Copy of GET /api/parks (backend/app/catalog.py). Keep in sync with it.
export const PREVIEW_PARKS: ParksResponse = {
  "addons": [
    {
      "code": "atv",
      "daily_rate": "150.00",
      "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
      "gear": "Helmet included",
      "max_qty": 1,
      "name": "4-wheeler",
      "terrain": "any"
    },
    {
      "code": "jetski",
      "daily_rate": "250.00",
      "description": "A jet ski that rides along on the trailer, ready for the lake.",
      "gear": "Life jacket included",
      "max_qty": 1,
      "name": "Jet ski",
      "terrain": "lake"
    },
    {
      "code": "ebike",
      "daily_rate": "33.00",
      "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
      "gear": "",
      "max_qty": 3,
      "name": "Electric bike",
      "terrain": "any"
    }
  ],
  "parks": [
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://gastateparks.reserveamerica.com/campsiteFilterAction.do?sitefilter=Campsite%20Electric&startIdx=0&contractCode=GA&parkId=530201",
      "city": "Blairsville",
      "delivery_miles": 92,
      "description": "At the base of Blood Mountain in the Chattahoochee National Forest, with a 22-acre mountain lake (Lake Trahlyta) and full-hookup RV sites.",
      "lat": 34.76294,
      "lng": -83.92843,
      "name": "Vogel State Park",
      "ramp": null,
      "slug": "vogel",
      "state": "Georgia",
      "summary": "Below Blood Mountain, beside a mountain lake, with full-hookup sites.",
      "terrain": [
        "mountains"
      ],
      "url": "https://gastateparks.org/Vogel"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://gastateparks.reserveamerica.com/campsiteFilterAction.do?sitefilter=Campsite%20Electric&startIdx=0&contractCode=GA&parkId=530158",
      "city": "Chatsworth",
      "delivery_miles": 61,
      "description": "High-elevation overlooks, hiking trails and a tucked-away mountain lake with a swimming beach. RV sites have water and electric hookups.",
      "lat": 34.76069,
      "lng": -84.69515,
      "name": "Fort Mountain State Park",
      "ramp": null,
      "slug": "fort-mountain",
      "state": "Georgia",
      "summary": "Mountaintop overlooks, hiking trails and a lake with a swimming beach.",
      "terrain": [
        "mountains"
      ],
      "url": "https://gastateparks.org/FortMountain"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "jetski",
          "daily_rate": "250.00",
          "description": "A jet ski that rides along on the trailer, ready for the lake.",
          "gear": "Life jacket included",
          "max_qty": 1,
          "name": "Jet ski",
          "terrain": "lake"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": null,
      "city": "Blairsville",
      "delivery_miles": 79,
      "description": "In the Blue Ridge Mountains, with full hookups, mountain views and direct access to Lake Nottely for boating and fishing.",
      "lat": 34.872,
      "lng": -84.006,
      "name": "Lake Nottely RV Park",
      "ramp": {
        "fee": "",
        "in_park": true,
        "lat": 34.8736,
        "lng": -84.00427,
        "miles": 0.2,
        "name": "Lake Nottely RV Park boat ramp"
      },
      "slug": "lake-nottely",
      "state": "Georgia",
      "summary": "Blue Ridge views and direct access to Lake Nottely.",
      "terrain": [
        "lake",
        "mountains"
      ],
      "url": "https://lakenottelyrv.com/"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "jetski",
          "daily_rate": "250.00",
          "description": "A jet ski that rides along on the trailer, ready for the lake.",
          "gear": "Life jacket included",
          "max_qty": 1,
          "name": "Jet ski",
          "terrain": "lake"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://newbook.thousandtrails.com/carolina-landing-rv-resort/?force_category_type_id=2",
      "city": "Fair Play",
      "delivery_miles": 106,
      "description": "In the Appalachian foothills right on the shore of Lake Hartwell: classic lakeside camping with full hookups for large rigs.",
      "lat": 34.499,
      "lng": -82.97757,
      "name": "Thousand Trails Carolina Landing",
      "ramp": {
        "fee": "Free",
        "in_park": false,
        "lat": 34.48826,
        "lng": -82.94535,
        "miles": 2.0,
        "name": "Glenn Ferry boat ramp"
      },
      "slug": "carolina-landing",
      "state": "South Carolina",
      "summary": "Lakeside camping right on the shore of Lake Hartwell.",
      "terrain": [
        "lake"
      ],
      "url": "https://thousandtrails.com/south-carolina/carolina-landing-rv-resort"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://www.sugarlakervpark.com/reservation-request/",
      "city": "Travelers Rest",
      "delivery_miles": 163,
      "description": "A peaceful park near the Blue Ridge Mountains, centered on a private 3-acre fishing lake, with spacious full-hookup sites.",
      "lat": 35.04014,
      "lng": -82.44025,
      "name": "Sugar Lake RV Park",
      "ramp": null,
      "slug": "sugar-lake",
      "state": "South Carolina",
      "summary": "A quiet park near the Blue Ridge, around a private fishing lake.",
      "terrain": [
        "mountains"
      ],
      "url": "https://www.sugarlakervpark.com/"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://camp.spaciousskiescampgrounds.com/bear-den/",
      "city": "Spruce Pine",
      "delivery_miles": 245,
      "description": "High in the Blue Ridge Mountains, right off the Blue Ridge Parkway, with a private lake, forest trails and full RV hookups.",
      "lat": 35.89239,
      "lng": -81.97537,
      "name": "Spacious Skies Bear Den",
      "ramp": null,
      "slug": "bear-den",
      "state": "North Carolina",
      "summary": "High on the Blue Ridge Parkway, with a private lake and forest trails.",
      "terrain": [
        "mountains"
      ],
      "url": "https://spaciousskiescampgrounds.com/bear-den/"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://app.fireflyreservations.com/reserve/property/BlueRidgeFallsRVResort",
      "city": "Lake Toxaway",
      "delivery_miles": 150,
      "description": "A mountain retreat surrounded by creeks and waterfalls, a base for hiking, kayaking and rock climbing.",
      "lat": 35.1438145,
      "lng": -82.930422,
      "name": "Blue Ridge Falls RV & Glamping Resort",
      "ramp": null,
      "slug": "blue-ridge-falls",
      "state": "North Carolina",
      "summary": "A mountain retreat among creeks and waterfalls.",
      "terrain": [
        "mountains"
      ],
      "url": "https://blueridgefallsrvresort.com/"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://booking.staylist.app/twincreek",
      "city": "Gatlinburg",
      "delivery_miles": 177,
      "description": "A wooded resort bordering Great Smoky Mountains National Park, with a running creek and fully equipped concrete RV pads.",
      "lat": 35.72521,
      "lng": -83.48267,
      "name": "Twin Creek RV Resort",
      "ramp": null,
      "slug": "twin-creek",
      "state": "Tennessee",
      "summary": "A wooded creekside resort on the edge of the Great Smoky Mountains.",
      "terrain": [
        "mountains"
      ],
      "url": "https://twincreekrvresort.com/"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "jetski",
          "daily_rate": "250.00",
          "description": "A jet ski that rides along on the trailer, ready for the lake.",
          "gear": "Life jacket included",
          "max_qty": 1,
          "name": "Jet ski",
          "terrain": "lake"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://resnexus.com/resnexus/reservations/book/356BF29C-8D5A-4B6D-8423-A88C64BAAC0A",
      "city": "Hermitage",
      "delivery_miles": 226,
      "description": "Right on the shore of Percy Priest Lake: lakefront sites with concrete pads and full hookups, a short drive from Nashville.",
      "lat": 36.15645,
      "lng": -86.60642,
      "name": "Nashville Shores RV Park",
      "ramp": {
        "fee": "",
        "in_park": true,
        "lat": 36.15485,
        "lng": -86.60553,
        "miles": 0.1,
        "name": "Nashville Shores marina ramp"
      },
      "slug": "nashville-shores",
      "state": "Tennessee",
      "summary": "Lakefront sites on Percy Priest Lake, a short drive from Nashville.",
      "terrain": [
        "lake"
      ],
      "url": "https://nashvilleshores.com/lodging/"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "jetski",
          "daily_rate": "250.00",
          "description": "A jet ski that rides along on the trailer, ready for the lake.",
          "gear": "Life jacket included",
          "max_qty": 1,
          "name": "Jet ski",
          "terrain": "lake"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": null,
      "city": "Langston",
      "delivery_miles": 122,
      "description": "On the eastern shore of 68,000-acre Lake Guntersville, with waterfront access, mountain-lake views and full hookups.",
      "lat": 34.46252,
      "lng": -86.18366,
      "name": "Mountain Lakes Resort",
      "ramp": {
        "fee": "Free",
        "in_park": false,
        "lat": 34.4063,
        "lng": -86.1781,
        "miles": 3.9,
        "name": "Town Creek (Hwy 227) boat ramp"
      },
      "slug": "mountain-lakes",
      "state": "Alabama",
      "summary": "Waterfront sites on 68,000-acre Lake Guntersville.",
      "terrain": [
        "lake"
      ],
      "url": "https://mountainlakesrvpark.com/"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "jetski",
          "daily_rate": "250.00",
          "description": "A jet ski that rides along on the trailer, ready for the lake.",
          "gear": "Life jacket included",
          "max_qty": 1,
          "name": "Jet ski",
          "terrain": "lake"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://gastateparks.reserveamerica.com/campsiteFilterAction.do?sitefilter=Campsite%20Electric&startIdx=0&contractCode=GA&parkId=530364",
      "city": "Acworth",
      "delivery_miles": 28,
      "description": "On a wooded peninsula in Lake Allatoona, about half an hour from our base, with RV sites that have water and electric hookups.",
      "lat": 34.14676,
      "lng": -84.70765,
      "name": "Red Top Mountain State Park",
      "ramp": {
        "fee": "Park parking fee",
        "in_park": true,
        "lat": 34.14711,
        "lng": -84.71862,
        "miles": 0.6,
        "name": "Red Top Mountain boat ramp"
      },
      "slug": "red-top-mountain",
      "state": "Georgia",
      "summary": "A wooded peninsula on Lake Allatoona, half an hour from our base.",
      "terrain": [
        "lake"
      ],
      "url": "https://gastateparks.org/RedTopMountain"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "jetski",
          "daily_rate": "250.00",
          "description": "A jet ski that rides along on the trailer, ready for the lake.",
          "gear": "Life jacket included",
          "max_qty": 1,
          "name": "Jet ski",
          "terrain": "lake"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://gastateparks.reserveamerica.com/campsiteFilterAction.do?sitefilter=Campsite%20Electric&startIdx=0&contractCode=GA&parkId=531350",
      "city": "Gainesville",
      "delivery_miles": 62,
      "description": "The only state park on Lake Lanier, with a sandy swimming beach, a boat ramp and roomy RV sites with water and electric hookups.",
      "lat": 34.39011,
      "lng": -83.74615,
      "name": "Don Carter State Park",
      "ramp": {
        "fee": "Park parking fee",
        "in_park": true,
        "lat": 34.39073,
        "lng": -83.73889,
        "miles": 0.4,
        "name": "Don Carter State Park boat ramp"
      },
      "slug": "don-carter",
      "state": "Georgia",
      "summary": "The only state park on Lake Lanier, with a sandy swimming beach.",
      "terrain": [
        "lake"
      ],
      "url": "https://gastateparks.org/DonCarter"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://reservations.unicoilodge.com/",
      "city": "Helen",
      "delivery_miles": 75,
      "description": "In the North Georgia mountains just outside the Alpine town of Helen, with a small lake, trails to Anna Ruby Falls and water and electric RV sites.",
      "lat": 34.7135,
      "lng": -83.72616,
      "name": "Unicoi State Park & Lodge",
      "ramp": null,
      "slug": "unicoi",
      "state": "Georgia",
      "summary": "Mountains, a small lake and trails to Anna Ruby Falls, near Helen.",
      "terrain": [
        "mountains"
      ],
      "url": "https://gastateparks.org/Unicoi"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://gastateparks.reserveamerica.com/campsiteFilterAction.do?sitefilter=Campsite%20Electric&startIdx=0&contractCode=GA&parkId=530148",
      "city": "Rising Fawn",
      "delivery_miles": 97,
      "description": "On the edge of a deep sandstone gorge on Lookout Mountain, with waterfalls, canyon-rim trails and water and electric RV sites.",
      "lat": 34.8385,
      "lng": -85.47664,
      "name": "Cloudland Canyon State Park",
      "ramp": null,
      "slug": "cloudland-canyon",
      "state": "Georgia",
      "summary": "On the rim of a deep gorge, with waterfalls and canyon trails.",
      "terrain": [
        "mountains"
      ],
      "url": "https://gastateparks.org/CloudlandCanyon"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "jetski",
          "daily_rate": "250.00",
          "description": "A jet ski that rides along on the trailer, ready for the lake.",
          "gear": "Life jacket included",
          "max_qty": 1,
          "name": "Jet ski",
          "terrain": "lake"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://reserve.southcarolinaparks.com/devils-fork",
      "city": "Salem",
      "delivery_miles": 133,
      "description": "The only public access to Lake Jocassee, with clear mountain water and waterfalls. Lakeside RV sites with water and electric; some take rigs up to 40 feet.",
      "lat": 34.95869,
      "lng": -82.95442,
      "name": "Devils Fork State Park",
      "ramp": {
        "fee": "Park entry fee",
        "in_park": true,
        "lat": 34.96325,
        "lng": -82.94961,
        "miles": 0.4,
        "name": "Devils Fork main boat ramp"
      },
      "slug": "devils-fork",
      "state": "South Carolina",
      "summary": "The only public access to clear, mountain-ringed Lake Jocassee.",
      "terrain": [
        "lake",
        "mountains"
      ],
      "url": "https://southcarolinaparks.com/devils-fork"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "jetski",
          "daily_rate": "250.00",
          "description": "A jet ski that rides along on the trailer, ready for the lake.",
          "gear": "Life jacket included",
          "max_qty": 1,
          "name": "Jet ski",
          "terrain": "lake"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://reserve.tnstateparks.com/harrison-bay",
      "city": "Harrison",
      "delivery_miles": 100,
      "description": "On the shore of Chickamauga Lake near Chattanooga, with a marina and lakeside RV sites with water and electric hookups.",
      "lat": 35.14751,
      "lng": -85.10395,
      "name": "Harrison Bay State Park",
      "ramp": {
        "fee": "Free",
        "in_park": true,
        "lat": 35.15016,
        "lng": -85.10798,
        "miles": 0.3,
        "name": "Wolftever Bridge boat launch"
      },
      "slug": "harrison-bay",
      "state": "Tennessee",
      "summary": "Lakeside sites and a marina on Chickamauga Lake, near Chattanooga.",
      "terrain": [
        "lake"
      ],
      "url": "https://tnstateparks.com/parks/harrison-bay"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "jetski",
          "daily_rate": "250.00",
          "description": "A jet ski that rides along on the trailer, ready for the lake.",
          "gear": "Life jacket included",
          "max_qty": 1,
          "name": "Jet ski",
          "terrain": "lake"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://reserve.alapark.com/lake-guntersville",
      "city": "Guntersville",
      "delivery_miles": 127,
      "description": "High on the bluffs above Lake Guntersville, with full-hookup sites (water, electric and sewer), forest trails and a lakeside beach.",
      "lat": 34.39491,
      "lng": -86.20797,
      "name": "Lake Guntersville State Park",
      "ramp": {
        "fee": "",
        "in_park": true,
        "lat": 34.39957,
        "lng": -86.20956,
        "miles": 0.3,
        "name": "Lake Guntersville State Park ramp"
      },
      "slug": "lake-guntersville",
      "state": "Alabama",
      "summary": "High on the bluffs above Lake Guntersville, with trails and a beach.",
      "terrain": [
        "lake",
        "mountains"
      ],
      "url": "https://www.alapark.com/parks/lake-guntersville-state-park"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": null,
      "city": "Hartselle",
      "delivery_miles": 174,
      "description": "A quiet, rural park in the Appalachian foothills with a fishing pond, a golf course and pull-through RV sites.",
      "lat": 34.38876,
      "lng": -86.86359,
      "name": "Quail Creek Resort",
      "ramp": null,
      "slug": "quail-creek",
      "state": "Alabama",
      "summary": "A quiet rural park with a fishing pond and a golf course.",
      "terrain": [],
      "url": "https://www.qcresort.com/"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://stayatwindrockpark.com/",
      "city": "Oliver Springs",
      "delivery_miles": 179,
      "description": "A privately owned off-road park with hundreds of miles of ATV and off-road trails, open around the clock. The campground has dry camping and full-hookup sites, and rigs well over 40 feet are regulars (the road up is steep and winding: gear down). A land-use permit is needed to ride.",
      "lat": 36.054454,
      "lng": -84.329461,
      "name": "Windrock Park",
      "ramp": null,
      "slug": "windrock",
      "state": "Tennessee",
      "summary": "Hundreds of miles of off-road trails, open around the clock.",
      "terrain": [
        "offroad"
      ],
      "url": "https://windrockpark.com/"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://www.campspot.com/book/top-trails-ohv-park",
      "city": "Talladega",
      "delivery_miles": 130,
      "description": "A 2,800-acre off-road park with more than 100 miles of ATV, UTV and dirt-bike trails. Its website lists primitive camping and full RV hookups.",
      "lat": 33.469817,
      "lng": -86.063624,
      "name": "Top Trails Outdoor Park",
      "ramp": null,
      "slug": "top-trails",
      "state": "Alabama",
      "summary": "2,800 acres with more than 100 miles of ATV, UTV and dirt-bike trails.",
      "terrain": [
        "offroad"
      ],
      "url": "https://toptrails.net/"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://carolinaadventureworld.com/stay/rv-park/",
      "city": "Winnsboro",
      "delivery_miles": 285,
      "description": "A 2,600-acre off-road park with 100+ miles of ATV, UTV and dirt-bike trails. Its website lists RV sites with water and electric and an improved dry-camping option.",
      "lat": 34.48654,
      "lng": -80.954798,
      "name": "Carolina Adventure World",
      "ramp": null,
      "slug": "carolina-adventure-world",
      "state": "South Carolina",
      "summary": "2,600 acres with more than 100 miles of off-road trails.",
      "terrain": [
        "offroad"
      ],
      "url": "https://carolinaadventureworld.com/"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": "https://direct-book.com/properties/gaoffroadadventures",
      "city": "Union Point",
      "delivery_miles": 128,
      "description": "A big off-road resort east of Atlanta, with more than 100 miles of trails for ATVs, side-by-sides and 4x4s, and RV parks and cabins on site.",
      "lat": 33.672104,
      "lng": -82.997593,
      "name": "Durhamtown Off Road Resort",
      "ramp": null,
      "slug": "durhamtown",
      "state": "Georgia",
      "summary": "A big off-road resort east of Atlanta with 100+ miles of trails.",
      "terrain": [
        "offroad"
      ],
      "url": "https://durhamtown.com/"
    },
    {
      "addons": [
        {
          "code": "atv",
          "daily_rate": "150.00",
          "description": "A 4-wheeler that rides along on the trailer. Check that your campground allows riding.",
          "gear": "Helmet included",
          "max_qty": 1,
          "name": "4-wheeler",
          "terrain": "any"
        },
        {
          "code": "ebike",
          "daily_rate": "33.00",
          "description": "Electric bikes waiting at the trailer, for the trails and the lake path. Up to three.",
          "gear": "",
          "max_qty": 3,
          "name": "Electric bike",
          "terrain": "any"
        }
      ],
      "booking_url": null,
      "city": "Jacksonville",
      "delivery_miles": 98,
      "description": "A mountain off-road park with ATV trails and an on-site campground; directory listings mention primitive camping and RV hookups.",
      "lat": 33.811295,
      "lng": -85.741722,
      "name": "Choccolocco Mountain ORV Park",
      "ramp": null,
      "slug": "choccolocco",
      "state": "Alabama",
      "summary": "A mountain off-road park with ATV trails and its own campground.",
      "terrain": [
        "offroad"
      ],
      "url": "https://www.alabama.travel/places-to-go/choccolocco-mountain-off-road-vehicle-park"
    }
  ],
  "transport": {
    "base": "Canton / Woodstock, GA",
    "delivery": {
      "per_mile": "4.50",
      "trips": 1
    },
    "truck": {
      "code": "truck",
      "daily_rate": "175.00",
      "description": "Our black 2026 RAM 2500 Turbo Diesel with a fifth-wheel hitch. For drivers with experience towing a large trailer.",
      "name": "2026 RAM 2500 Turbo Diesel"
    }
  }
};

// Same rules as backend/app/services/pricing.py, for display only.
const DEPOSIT_PERCENT = 30;
const MAX_NIGHTS = 60;

class PreviewError extends Error {
  status: number;
  code?: string;
  constructor(message: string, status = 400, code?: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const cents = (n: number) => Math.round(n * 100) / 100;
const fixed = (n: number) => cents(n).toFixed(2);

const NEEDS = { mountains: "mountain parks", lake: "lake parks" } as const;

/* A destination the guest typed in: same rules as catalog.custom_place() on the
   server. The preview has no server, so the browser measures the road miles
   from the same routing service. */
const BASE = { lat: 34.169, lng: -84.505 };
const MAX_DELIVERY_MILES = 400;
const REGION = { lat: [24, 40], lng: [-92, -75] };
const milesCache = new Map<string, number>();

type TypedPlace = { name: string; lat: number; lng: number; delivery_miles: number };

async function typedPlace(raw: { name?: string; lat?: number; lng?: number } | undefined): Promise<TypedPlace> {
  const name = (raw?.name ?? "").trim();
  const lat = Number(raw?.lat);
  const lng = Number(raw?.lng);
  if (!name) throw new PreviewError("Please type where you're staying and pick it from the suggestions.");
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    throw new PreviewError("Please pick the place from the suggestions so we can find it on the map.");
  }
  if (lat < REGION.lat[0] || lat > REGION.lat[1] || lng < REGION.lng[0] || lng > REGION.lng[1]) {
    throw new PreviewError("That place is outside the area we deliver to. Please contact us about it.");
  }
  const key = `${lat.toFixed(4)},${lng.toFixed(4)}`;
  let miles = milesCache.get(key);
  if (miles === undefined) {
    try {
      const res = await fetch(
        `https://router.project-osrm.org/route/v1/driving/${BASE.lng},${BASE.lat};${lng},${lat}?overview=false`,
      );
      const data = await res.json();
      miles = Math.round(data.routes[0].distance / 1609.344);
      milesCache.set(key, miles);
    } catch {
      throw new PreviewError(
        "We couldn't measure the distance to that place right now. Please try again, choose a campground from the list, or contact us.",
        503,
      );
    }
  }
  if (miles > MAX_DELIVERY_MILES) {
    throw new PreviewError(
      `That place is ${miles} miles from our base, further than we deliver. Please contact us and we'll see what we can do.`,
    );
  }
  return { name, lat, lng, delivery_miles: miles };
}

/** Same checks as catalog.resolve() on the server. */
function extras(parkSlug: string | undefined, codes: string[] | undefined, nights: number, place?: TypedPlace): AddonLine[] {
  // A typed place may ask for any extra (the owner confirms).
  const park = place
    ? { terrain: ["mountains", "lake"] as string[] }
    : parkSlug
      ? PREVIEW_PARKS.parks.find((p) => p.slug === parkSlug)
      : undefined;
  if (parkSlug && !park) throw new PreviewError("Please choose a campground from the list.");
  const picked = new Map<string, number>();
  for (const value of codes ?? []) {
    if (!value) continue;
    const [code, qtyText] = value.split(":");
    const qty = qtyText === undefined ? 1 : Number(qtyText);
    if (!Number.isInteger(qty)) throw new PreviewError("Please choose how many.");
    if (!picked.has(code)) picked.set(code, qty);
  }
  return [...picked].map(([code, qty]) => {
    const addon = PREVIEW_PARKS.addons.find((a) => a.code === code);
    if (!addon) throw new PreviewError("That extra isn't available.");
    if (!park) throw new PreviewError("Choose your campground to add extras.");
    if (addon.terrain !== "any" && !(park.terrain as string[]).includes(addon.terrain)) {
      throw new PreviewError(`${addon.name}s are only available at ${NEEDS[addon.terrain]}.`);
    }
    if (qty < 1 || qty > addon.max_qty) {
      throw new PreviewError(
        addon.max_qty > 1 ? `You can add up to ${addon.max_qty} ${addon.name.toLowerCase()}s.` : `One ${addon.name.toLowerCase()} per booking.`,
      );
    }
    const rate = Number(addon.daily_rate);
    return { code, name: addon.name, daily_rate: fixed(rate), days: nights, qty, total: fixed(rate * nights * qty) };
  });
}

/** Same rules as catalog.resolve_transport() and pricing.transport_line(). */
function getThere(
  code: string | undefined,
  parkSlug: string | undefined,
  experience: boolean,
  nights: number,
  place?: TypedPlace,
): TransportLine {
  const c = code || "self";
  const park = place ?? PREVIEW_PARKS.parks.find((p) => p.slug === parkSlug);
  const t = PREVIEW_PARKS.transport;
  if (c === "truck") {
    if (!experience) {
      throw new PreviewError("Renting our truck requires experience towing a large trailer. Please confirm it, or choose delivery.");
    }
    const rate = Number(t.truck.daily_rate);
    return { code: "truck", name: `${t.truck.name} rental`, daily_rate: fixed(rate), days: nights, total: fixed(rate * nights) };
  }
  if (c === "delivery") {
    if (!park) {
      throw new PreviewError("Delivery is priced by distance, so please choose a campground or type where you're staying.");
    }
    const per = Number(t.delivery.per_mile);
    return {
      code: "delivery",
      name: "Delivery and setup",
      miles: park.delivery_miles,
      trips: t.delivery.trips,
      per_mile: fixed(per),
      total: fixed(per * park.delivery_miles * t.delivery.trips),
    };
  }
  if (c !== "self") throw new PreviewError("Please choose how the trailer gets to the campsite.");
  return { code: "self", name: "Your own truck", total: "0.00" };
}

async function quote(body: {
  start?: string;
  end?: string;
  park?: string;
  place?: { name?: string; lat?: number; lng?: number };
  addons?: string[];
  transport?: string;
  towing_experience?: boolean;
}): Promise<QuoteResponse> {
  const t = PREVIEW_TRAILER;
  const start = body.start ?? "";
  const end = body.end ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(start) || !/^\d{4}-\d{2}-\d{2}$/.test(end)) {
    throw new PreviewError("Please choose valid dates.");
  }
  const nights = Math.round((Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`)) / 86_400_000);
  if (nights <= 0) throw new PreviewError("Return date must be after the pickup date.");
  if (nights < t.min_nights) throw new PreviewError(`This camper has a ${t.min_nights}-night minimum rental.`);
  if (nights > MAX_NIGHTS) throw new PreviewError(`Rentals are limited to ${MAX_NIGHTS} nights. Contact us for longer trips.`);

  const place = body.park === "custom" ? await typedPlace(body.place) : undefined;
  const lines = extras(body.park, body.addons, nights, place);
  const transport = getThere(body.transport, body.park, body.towing_experience === true, nights, place);
  const addonsTotal = cents(lines.reduce((sum, l) => sum + Number(l.total), 0));
  const subtotal = cents(Number(t.daily_rate) * nights);
  const total = cents(subtotal + Number(t.cleaning_fee) + addonsTotal + Number(transport.total));
  const deposit = cents((total * DEPOSIT_PERCENT) / 100);
  return {
    available: true,
    deposit_percent: DEPOSIT_PERCENT,
    place: place ? { name: place.name, delivery_miles: place.delivery_miles } : null,
    quote: {
      days: nights,
      daily_rate: fixed(Number(t.daily_rate)),
      subtotal: fixed(subtotal),
      cleaning_fee: fixed(Number(t.cleaning_fee)),
      total: fixed(total),
      deposit_due: fixed(deposit),
      balance_due: fixed(total - deposit),
      // On every booking, the trailer alone included.
      security_deposit: fixed(Number(t.security_deposit)),
      addons: lines,
      addons_total: fixed(addonsTotal),
      transport,
    },
  };
}

/** Answers the API calls the public pages make, without a server. */
export async function previewApi<T>(path: string, init?: RequestInit): Promise<T> {
  const route = path.split("?")[0];
  const slug = PREVIEW_TRAILER.slug;
  let result: unknown;
  if (route === "/api/parks") result = PREVIEW_PARKS;
  else if (route === "/api/campers") result = { campers: [PREVIEW_TRAILER] };
  else if (route === `/api/campers/${slug}`) result = { camper: PREVIEW_TRAILER };
  else if (route === `/api/campers/${slug}/availability`) result = { booked: [] };
  else if (route === "/api/quote") result = await quote(JSON.parse(String(init?.body ?? "{}")));
  else if (route === "/api/distance") {
    const q = new URLSearchParams(path.split("?")[1] ?? "");
    const place = await typedPlace({ name: "place", lat: Number(q.get("lat")), lng: Number(q.get("lng")) });
    const per = Number(PREVIEW_PARKS.transport.delivery.per_mile);
    result = { delivery_miles: place.delivery_miles, delivery_total: fixed(per * place.delivery_miles * PREVIEW_PARKS.transport.delivery.trips) };
  } else if (route.startsWith("/api/manage/")) {
    throw new PreviewError(
      "Managing bookings online goes live together with booking. Nothing was changed.",
      503,
    );
  } else if (route === "/api/contact") {
    throw new PreviewError(
      "The contact form goes online together with booking. Nothing was sent; please email or call us for now.",
      503,
    );
  }
  else if (route.startsWith("/api/campers/")) throw new PreviewError("Camper not found.", 404);
  else if (route.startsWith("/api/admin")) {
    throw new PreviewError("The owner dashboard goes online together with the booking system.", 503);
  } else {
    throw new PreviewError("Online booking isn't open yet. Nothing was saved or charged.", 503);
  }
  return result as T;
}
