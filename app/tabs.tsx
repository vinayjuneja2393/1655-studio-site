"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type Tab = { id: string; label: ReactNode; panel: ReactNode };

/**
 * Tabs that keep every panel in the HTML. Arrow keys move between them. The look comes from the class names,
 * because the home page has two kinds: a list on the left, and a row along the top.
 */
export function Tabs({ name, tabs, classes, vertical }: {
  name: string;
  tabs: Tab[];
  vertical?: boolean;
  classes: { root: string; list: string; tab: string; panel: string };
}) {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLDivElement>(null);

  const move = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    const to = step ? (on + step + tabs.length) % tabs.length : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : null;
    if (to === null) return;
    e.preventDefault();
    setOn(to);
    list.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[to]?.focus();
  };

  return (
    <div className={classes.root}>
      <div ref={list} className={classes.list} role="tablist" aria-label={name} aria-orientation={vertical ? "vertical" : "horizontal"} onKeyDown={move}>
        {tabs.map((x, i) => (
          <button
            key={x.id}
            id={`tab-${x.id}`}
            type="button"
            role="tab"
            className={classes.tab}
            aria-selected={on === i}
            aria-controls={`panel-${x.id}`}
            tabIndex={on === i ? 0 : -1}
            onClick={() => setOn(i)}
          >
            {x.label}
          </button>
        ))}
      </div>
      {tabs.map((x, i) => (
        <div key={x.id} id={`panel-${x.id}`} role="tabpanel" aria-labelledby={`tab-${x.id}`} className={classes.panel} hidden={on !== i}>
          {x.panel}
        </div>
      ))}
    </div>
  );
}
