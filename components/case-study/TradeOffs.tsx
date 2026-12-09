export type TradeOff = {
  /** Short context label, e.g. the screen or question the decision belongs to */
  context: string;
  /** The decision, stated as a choice. One sentence, no trailing period needed. */
  chose: string;
  /** What the decision cost. One or two sentences. */
  cost: string;
  /** What it bought. One sentence, kept short. */
  result: string;
};

/**
 * A case study's trade-offs: each decision on the left, what it cost on the
 * right, marked off by a heavy rule so the two sides read as a tension.
 *
 * Styled in globals.css (`.trade-offs`) rather than with utilities, because
 * the body's `.prose-v2` rules for ol, li, h3 and p are unlayered CSS and
 * would beat any Tailwind utility set on the same properties.
 *
 * It stays an <ol>, so assistive tech announces a real count of decisions.
 */
export default function TradeOffs({ items }: { items: TradeOff[] }) {
  return (
    <ol className="trade-offs">
      {items.map((item, i) => (
        <li key={item.chose} className="trade-offs__item">
          <div className="trade-offs__choice">
            <p className="trade-offs__eyebrow">
              <span className="tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="trade-offs__slash" aria-hidden="true">
                /
              </span>
              {item.context}
            </p>
            <h3 className="trade-offs__chose">{item.chose}</h3>
          </div>

          <div className="trade-offs__side">
            <div className="trade-offs__cost">
              <p className="trade-offs__eyebrow">What it cost</p>
              <p className="trade-offs__cost-text">{item.cost}</p>
            </div>
            <p className="trade-offs__result">
              <strong>Result.</strong> {item.result}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
