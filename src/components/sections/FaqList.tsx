import type { Faq } from "@/content/faq";

type Item = { id: string; q: string; a: string[] };

function Accordion({ items }: { items: Item[] }) {
  return (
    <div className="faq-list">
      {items.map((item) => (
        <details key={item.id} className="faq-item" id={item.id}>
          <summary>
            <span className="faq-q">{item.q}</span>
            <span className="faq-icon" aria-hidden="true" />
          </summary>
          <div className="faq-answer">
            {item.a.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}

export function FaqList({ items }: { items: Faq[] }) {
  return <Accordion items={items} />;
}

const toId = (q: string) =>
  q
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);

export function QaList({ items }: { items: { q: string; a: string }[] }) {
  return <Accordion items={items.map((i) => ({ id: toId(i.q), q: i.q, a: [i.a] }))} />;
}
