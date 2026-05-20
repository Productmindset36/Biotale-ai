/**
 * Small "what you do here · why it matters" card. Shown at the top of every
 * Adopt sub-route. No ceremony. One line per question.
 */
export function WhyCard({
  what,
  why,
  cta,
}: {
  what: string;
  why: string;
  cta?: { label: string; href: string };
}) {
  return (
    <aside className="ws-why">
      <div className="ws-why-row">
        <div className="ws-why-cell">
          <div className="ws-why-label">What you do here</div>
          <div className="ws-why-text">{what}</div>
        </div>
        <div className="ws-why-cell">
          <div className="ws-why-label">Why it matters</div>
          <div className="ws-why-text">{why}</div>
        </div>
        {cta && (
          <a className="ws-why-cta" href={cta.href}>
            {cta.label} →
          </a>
        )}
      </div>
    </aside>
  );
}
