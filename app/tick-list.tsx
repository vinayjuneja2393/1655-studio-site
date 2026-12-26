import { tickComma, type TickItem } from "./home-data";
import t from "./studio.module.css";

/** What's in the card: the thing in bold, then what it does for them. */
export function TickList({ items, lead }: { items: TickItem[]; lead?: string }) {
  return (
    <div className={t.ticks}>
      {lead && <p className={t.ticksLead}>{lead}</p>}
      <ul>
      {items.map((x) => (
        <li key={x.what}>
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>
            <b>{x.what}</b>
            {tickComma(x.why) && ","} {x.why}
          </span>
        </li>
      ))}
      </ul>
    </div>
  );
}
