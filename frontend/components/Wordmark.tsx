import { SITE_NAME } from "@/lib/api";

/** The site name as a logo: the first word in script (Pinyon Script), the rest
 *  in spaced Bodoni capitals, e.g. "Luxe TRAVEL RV". Size it with the font size
 *  of the parent (that sets the capitals; the script is 2.9× larger). */
export default function Wordmark({ className = "" }: { className?: string }) {
  const [first, ...rest] = SITE_NAME.split(" ");
  return (
    <span className={`inline-flex items-baseline gap-[0.6em] whitespace-nowrap ${className}`}>
      <span className="font-script text-[2.9em] font-normal normal-case leading-none tracking-normal">{first}</span>{" "}
      {rest.length > 0 && <span className="font-caps uppercase leading-none tracking-[0.34em]">{rest.join(" ")}</span>}
    </span>
  );
}
