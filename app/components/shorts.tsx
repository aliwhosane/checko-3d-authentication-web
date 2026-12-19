'use client';


/*
 * Section · Shorts — four square videos in one row. Each entry can carry a YouTube id; with one,
 * the poster is YouTube's own thumbnail and the card opens the video there. Without one it shows a
 * still from the site's own photography and stays unclickable.
 */

export type Short = { id?: string; title: string; kicker: string; len: string; cover: string; tone: 'green' | 'apricot' | 'sage' | 'cyan' };

const SHORTS: Short[] = [
  { title: 'What a Checko label actually is', kicker: 'The basics', len: '0:45', cover: 'blog/package', tone: 'green' },
  { title: 'Scanning a pack in one go', kicker: 'How to verify', len: '0:30', cover: 'blog/retail', tone: 'apricot' },
  { title: 'Why a photocopy fails the check', kicker: '3D vs flat', len: '0:38', cover: 'blog/lab', tone: 'sage' },
  { title: 'From factory line to shop shelf', kicker: 'Track and trace', len: '0:52', cover: 'voices/bg-cv', tone: 'cyan' },
];

const Play = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6.5 18 12l-9 5.5z" fill="currentColor" /></svg>
);

export default function Shorts() {
  return (
    <section className="shorts" id="watch" aria-labelledby="shorts-title">
      <div className="yt-head" data-sx="rise">
        <div>
          <h2 id="shorts-title">Checko in <span className="hl">under a minute.</span></h2>
          <p className="yt-lead">Short videos on how the label works, how a scan runs and what brands do with what comes back.</p>
        </div>
      </div>

      <div className="yt-rail" role="list">
        {SHORTS.map((s, i) => {
          const body = (
            <>
              <span className="yt-poster">
                <img src={s.id ? `https://i.ytimg.com/vi/${s.id}/hq720.jpg` : `/assets/${s.cover}.webp`} alt="" loading={i < 3 ? 'eager' : 'lazy'} decoding="async" />
                <span className="yt-scrim" />
                <span className="yt-play"><Play /></span>
                <span className="yt-len">{s.len}</span>
              </span>
              <span className="yt-meta">
                <small>{s.kicker}</small>
                <b>{s.title}</b>
              </span>
            </>
          );
          const cls = `yt-card t-${s.tone}`;
          return (
            <div className="yt-item" role="listitem" key={s.title} style={{ ['--i' as string]: i }}>
              {s.id
                ? <a className={cls} href={`https://www.youtube.com/watch?v=${s.id}`} target="_blank" rel="noopener noreferrer">{body}</a>
                : <span className={cls} aria-label={`${s.title} — video coming soon`}>{body}</span>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
