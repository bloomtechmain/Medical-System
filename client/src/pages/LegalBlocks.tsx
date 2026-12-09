import { Fragment, ReactNode, useEffect, useRef, useState } from 'react';
import type { LegalBlock, LegalRun } from '../legal/types';

// Renders the generated legal content (see scripts/docx-to-legal.py) in the
// public-site style: a sticky contents sidebar beside the document on large
// screens, stacked above it on small ones.

export const headingId = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Emails, web addresses and phone numbers in the documents become links.
const LINK_RE = /([\w.+-]+@[\w-]+(?:\.[\w-]+)+|https?:\/\/[^\s)]+|\+94(?: \d+)+)/g;

const linkify = (text: string, keyBase: string): ReactNode[] =>
  text.split(LINK_RE).map((part, i) => {
    if (i % 2 === 0) return part;
    const href = part.includes('@')
      ? `mailto:${part}`
      : part.startsWith('http')
        ? part
        : `tel:${part.replace(/\s/g, '')}`;
    const external = href.startsWith('http');
    return (
      <a
        key={`${keyBase}-${i}`}
        href={href}
        className="font-medium text-suwela-blue hover:text-suwela-deep hover:underline break-words"
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {part}
      </a>
    );
  });

const Runs = ({ runs }: { runs: LegalRun[] }) => (
  <>
    {runs.map((run, i) => {
      const lines = run.t.split('\n');
      const content = lines.map((line, j) => (
        <Fragment key={j}>
          {j > 0 && <br />}
          {linkify(line, `${i}-${j}`)}
        </Fragment>
      ));
      return run.b
        ? <strong key={i} className="font-semibold text-suwela-navy">{content}</strong>
        : <Fragment key={i}>{content}</Fragment>;
    })}
  </>
);

const Block = ({ block }: { block: LegalBlock }) => {
  switch (block.type) {
    case 'heading':
      return (
        <h2
          id={headingId(block.text)}
          className="scroll-mt-28 pt-8 font-display text-3xl leading-tight text-suwela-navy first:pt-0"
        >
          {block.text}
        </h2>
      );
    case 'paragraph':
      return <p><Runs runs={block.runs} /></p>;
    case 'callout':
      return (
        <div role="note" className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-900">
          <Runs runs={block.runs} />
        </div>
      );
    case 'list':
      return (
        <ul className="list-disc space-y-1.5 pl-6 marker:text-suwela-green">
          {block.items.map((item, i) => <li key={i}><Runs runs={item} /></li>)}
        </ul>
      );
    case 'table':
      return (
        <div className="overflow-x-auto rounded-2xl border border-suwela-line bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-suwela-paper text-suwela-navy">
              <tr>
                {block.header.map((h, i) => (
                  <th key={i} scope="col" className="px-4 py-3 font-semibold align-top">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-suwela-line">
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c} className="px-4 py-3 align-top"><Runs runs={cell} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
};

// Below the fixed 76px site nav, plus a little breathing room: a section
// counts as "current" once its heading has scrolled up past this line.
const ACTIVE_OFFSET = 120;

// Scroll-spy: the id of the last heading that has scrolled past the offset.
const useActiveHeading = (ids: string[]) => {
  const [active, setActive] = useState(ids[0] ?? '');
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = ids[0] ?? '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= ACTIVE_OFFSET) current = id;
        else if (el) break;
      }
      // At the very bottom the last short sections can never reach the
      // offset line; treat the final heading as current there.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = ids[ids.length - 1] ?? current;
      }
      setActive(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ids]);
  return active;
};

const LegalBlocks = ({ blocks }: { blocks: LegalBlock[] }) => {
  const headings = blocks.filter((b): b is Extract<LegalBlock, { type: 'heading' }> => b.type === 'heading');
  const [ids] = useState(() => headings.map(h => headingId(h.text)));
  const active = useActiveHeading(ids);

  // Keep the highlighted entry visible inside the (scrollable) sidebar.
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const aside = navRef.current?.parentElement;
    const link = navRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!aside || !link || aside.scrollHeight <= aside.clientHeight) return;
    const a = aside.getBoundingClientRect();
    const l = link.getBoundingClientRect();
    if (l.top < a.top || l.bottom > a.bottom) {
      aside.scrollTop += l.top - a.top - a.height / 2 + l.height / 2;
    }
  }, [active]);

  return (
    <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
        <nav ref={navRef} aria-label="Contents" className="rounded-2xl border border-suwela-line bg-suwela-paper p-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-suwela-green">Contents</p>
          <ol className="space-y-1 text-sm">
            {headings.map(h => {
              const id = headingId(h.text);
              const isActive = id === active;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    data-id={id}
                    aria-current={isActive ? 'location' : undefined}
                    className={`block rounded-lg border-l-[3px] px-3 py-1.5 transition-colors ${
                      isActive
                        ? 'border-suwela-green bg-white font-semibold text-suwela-navy shadow-sm'
                        : 'border-transparent text-suwela-slate hover:text-suwela-blue'
                    }`}
                  >
                    {h.text}
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      </aside>

      <article className="min-w-0 space-y-5 text-[15px] leading-relaxed text-suwela-ink">
        {blocks.map((block, i) => <Block key={i} block={block} />)}
      </article>
    </div>
  );
};

export default LegalBlocks;
