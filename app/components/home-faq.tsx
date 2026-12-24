'use client';

import { useRef, useState } from 'react';
import './home-faq.css';

/*
 * Home page FAQ: "Good questions. Straight answers." Two columns of cards; one answer open at a time
 * (the <details> share a name). The first six show; "Load more" reveals the rest and moves focus to the first new one.
 * Questions are listed in reading order: on wide screens they alternate left, right; on phones they stack in this order.
 */
const FAQ: [string, string][] = [
  ['Can a really good copy pass the check?', 'No. A copy can match the picture, but it is flat. The app checks for the raised 3D pattern, so photocopies and high-resolution reprints fail.'],
  ['What if someone copies the serial number?', 'It will not verify. Every serial number is tied to one 3D pattern, so it only works on its own label.'],
  ['Do customers need a special phone or scanner?', 'No. The free Checko app works with a standard 5MP phone camera, and nobody has to log in to check a product.'],
  ['Will it slow down our packing line?', 'No. Labels can be applied by hand, semi-automatically or fully automatically, and have been tested on high-speed lines.'],
  ['What else can one scan do for us?', 'The same scan can register a warranty, add reward points, share product demos and offers, and follow your stock.'],
  ['What can we put a Checko label on?', 'Almost any pack. Checko comes as labels, tags, tapes and seals, on paper, film or plastic, with tamper-evident, heat-resistant and tear-resistant options.'],
  ['How does the app tell a real label from a fake?', 'It checks that the pattern is raised, not printed, and that it matches the label’s serial number. The app then shows “Genuine” or “Copy detected” in seconds.'],
  ['Can it work inside our own app?', 'Yes. Checko can be integrated with your existing customer app.'],
  ['Can we see where fakes are turning up?', 'Yes. Your dashboard shows genuine and suspect scans by city and region, with alerts when something looks wrong.'],
  ['What if a customer finds a fake?', 'They can report it straight from the Checko app.'],
  ['Is the technology patented?', 'Yes, in India and the US. Checko was born at IIT Kanpur’s National Centre for Flexible Electronics.'],
  ['How do we get started?', 'With a call about your products, risks and packaging. Then you test sample labels on your own line, we set up your codes and dashboard, and you roll out.'],
];
/** How many questions show before "Load more". */
const FIRST = 6;

export default function HomeFaq() {
  const [all, setAll] = useState(false);
  const firstNew = useRef<HTMLElement | null>(null);

  const more = () => {
    setAll(true);
    // focus the first newly shown question once it is on the page
    requestAnimationFrame(() => firstNew.current?.focus({ preventScroll: true }));
  };

  const card = (i: number) => {
    const [q, a] = FAQ[i];
    return (
      <details key={q} name="checko-faq" style={{ order: i }} hidden={!all && i >= FIRST}>
        <summary ref={i === FIRST ? firstNew : undefined}>{q}<i aria-hidden="true" /></summary>
        <p>{a}</p>
      </details>
    );
  };
  const col = (side: 0 | 1) => FAQ.map((_, i) => i).filter(i => i % 2 === side).map(card);

  return (
    <section className="fa" id="faq" aria-labelledby="fa-t">
      <h2 id="fa-t">Good questions. <span className="hl">Straight answers.</span></h2>
      <div className="fa-l">
        <div className="fa-c">{col(0)}</div>
        <div className="fa-c">{col(1)}</div>
        {!all && <button className="fa-more" type="button" onClick={more}>Load more</button>}
      </div>
    </section>
  );
}
