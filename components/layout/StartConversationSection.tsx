"use client";

import { SharpCtaButton } from "@/components/ui/SharpCtaButton";

function paintClosingButton(node: HTMLAnchorElement | null, outline: boolean) {
  if (!node) return;
  node.style.setProperty("border-radius", "9999px", "important");
  const icon = node.querySelector<HTMLElement>(".btn-sharp__icon");
  const label = node.querySelector<HTMLElement>(".btn-sharp__label");
  icon?.style.setProperty("border-radius", "9999px", "important");
  if (!outline) return;
  node.style.setProperty("background", "transparent", "important");
  node.style.setProperty("background-color", "transparent", "important");
  node.style.setProperty("border", "1px solid #1a1a1a", "important");
  node.style.setProperty("color", "#1a1a1a", "important");
  label?.style.setProperty("color", "#1a1a1a", "important");
  icon?.style.setProperty("background", "transparent", "important");
  icon?.style.setProperty("background-color", "transparent", "important");
  icon?.style.setProperty("color", "#1a1a1a", "important");
  icon?.style.setProperty("border", "1px solid #1a1a1a", "important");
  icon?.style.setProperty("box-shadow", "none", "important");
  icon?.style.setProperty("width", "calc(var(--btn-sharp-min-h) - 14px)", "important");
  icon?.style.setProperty("height", "calc(var(--btn-sharp-min-h) - 14px)", "important");
  icon?.style.setProperty("margin-block", "6px", "important");
  icon?.style.setProperty("margin-inline-end", "6px", "important");
}

export function StartConversationSection() {
  return (
    <section className="site-closing" aria-labelledby="start-conversation-heading">
      <div className="site-closing__inner hero-fold-gutter mx-auto w-full">
        <h2 id="start-conversation-heading" className="site-closing__heading">
          <span className="site-closing__heading-line">Discuss The Decisions</span>
          <span className="site-closing__heading-line font-serif-display italic">
            Ahead For Your Business
          </span>
        </h2>
        <p className="site-closing__body">
          Tell us about the issue, project, or growth move on your desk. A
          short strategy call lets us understand the context and see where
          Upstegy can help.
        </p>
        <div className="site-closing__actions">
          <SharpCtaButton
            href="/contact"
            label="Request a business assessment"
            variant="surface"
            className="site-closing__btn site-closing__btn--outline"
            ref={(node) => paintClosingButton(node, true)}
          />
          <SharpCtaButton
            href="/book-a-strategy-call"
            label="Book a strategy call"
            variant="navy"
            className="site-closing__btn"
            ref={(node) => paintClosingButton(node, false)}
          />
        </div>
      </div>
    </section>
  );
}
