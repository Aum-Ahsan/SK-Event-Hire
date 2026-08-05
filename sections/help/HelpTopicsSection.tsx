import React from "react";
import { helpTopics } from "@/lib/data";

export function HelpTopicsSection({ onJump }: { onJump: (id: string) => void }) {
  return (
    <section className="help-topics help-width">
      <header>
        <span>START BY TOPIC</span>
        <h2>Browse help topics</h2>
        <p>Choose a topic to find the right guidance quickly.</p>
      </header>
      <div>
        {helpTopics.map((x, i) => (
          <button type="button" onClick={() => onJump(x[2])} key={x[0]}>
            <i>{["▤", "◇", "▣", "▱", "↻", "$", "✎", "!", "♡"][i]}</i>
            <span>
              <b>{x[0]}</b>
              <small>{x[1]}</small>
            </span>
            <em>＋</em>
          </button>
        ))}
      </div>
    </section>
  );
}
