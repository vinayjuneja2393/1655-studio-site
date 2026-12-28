import s from "./site.module.css";
import { Arrow } from "./ui";

export type Row = { label: string; detail: string; href?: string; copy?: boolean; newTab?: boolean };

export function RowLink({ row, onClick }: { row: Row; onClick?: () => void }) {
  const body = (
    <>
      <span className={s.rowLabel}>{row.label}</span>
      <span className={s.rowDetail}>{row.detail}</span>
      {!row.href ? <span /> : row.copy ? <span className={s.copySlot} /> : <Arrow />}
    </>
  );
  if (!row.href) return <div className={s.rowStatic}>{body}</div>;
  const newTab = row.newTab || row.href.startsWith("http");
  return (
    <a
      className={s.rowLink}
      href={row.href}
      onClick={onClick}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
    >
      {body}
    </a>
  );
}
