import { useEffect, useRef, useState } from 'react';
import BentoCard from '../components/BentoCard.jsx';
import { Claude, Gmail, Linear, OpenAI, Slack } from '../components/Brands.jsx';
import GitHubIcon from '../components/GitHubIcon.jsx';
import { watch } from '../lib/motion.js';

/* How Dream works, as four pictures in a row: the apps it reads, the few it lets through, the
   reply an agent drafts, and what it learns from you for next time. */

const Tile = ({ Logo, claude }) => <span className={claude ? 'ui lwt cl' : 'ui lwt'}><Logo /></span>;
const Apps = (
  <div className="lwa">
    <Tile Logo={Slack} /><Tile Logo={Gmail} /><Tile Logo={GitHubIcon} />
    <Tile Logo={Linear} /><Tile Logo={Claude} claude /><Tile Logo={OpenAI} />
  </div>
);

const ROWS = [
  [Slack, 'Theo needs a yes before 6', 'needs'],
  [OpenAI, 'Batched moves passed'],
  [Slack, 'web deployed', 'hidden'],
  [GitHubIcon, 'Bump vite', 'hidden'],
  [Gmail, 'Your receipt', 'hidden'],
];
const Few = (
  <div className="ui lwl">
    {ROWS.map(([Logo, text, kind]) => (
      <div key={text} className={kind === 'hidden' ? 'lwr hid' : 'lwr'}>
        <span className="lwi"><Logo /></span><span className="lwx">{text}</span>
        {kind === 'needs' && <i className="lwd" />}
        {kind === 'hidden' && <em>Hidden</em>}
      </div>
    ))}
  </div>
);

const Draft = (
  <div className="lwf">
    <div className="lwh"><span className="lwi cl"><Claude /></span>Reply to Theo</div>
    <p>Yes, turn it on tonight. Post in #sync once it is live.</p>
  </div>
);

const Learn = (
  <div className="lwn">
    <div className="ui lwo"><em>Your note</em><p>Launch emails always need me.</p></div>
    <i className="lwk" />
    <div className="lwe">
      <div className="lwr"><span className="lwi"><Gmail /></span><span className="lwx">Lena, launch email copy</span><i className="lwd" /></div>
      <em>Next time · in Needs you</em>
    </div>
  </div>
);

const STEPS = [
  { title: 'Connect your apps', body: 'Slack, Gmail, GitHub and Linear, beside your Claude Code and Codex agents.', visual: Apps },
  { title: 'Only a few reach you', body: 'The rest is hidden, and each one says why.', visual: Few },
  { title: 'An agent drafts the answer', body: 'On the Claude or Codex plan you already pay for.', visual: Draft },
  { title: 'It learns from you', body: 'Your replies and notes teach it what to bring you next time.', visual: Learn },
];

export default function Learns() {
  const grid = useRef(null);
  const [run, setRun] = useState(false);
  useEffect(() => watch(grid.current, setRun), []);
  return (
    <section id="how" className={run ? 'sec run' : 'sec'}>
      <div className="wrap" style={{ marginBottom: 40 }}>
        <h2 className="h2 rv">Dream learns what needs you.</h2>
      </div>
      <div className="wrap bento lwb" ref={grid}>
        {STEPS.map((s, i) => (
          <BentoCard key={s.title} className={`rv d${Math.min(i + 1, 3)}`} title={s.title} body={s.body}
            visual={<div className="shot lws" aria-hidden="true"><span className="lwnum">{`0${i + 1}`}</span>{s.visual}</div>} />
        ))}
        {[1, 2, 3].map(n => <span key={n} className="lwar" style={{ '--n': n }} aria-hidden="true">→</span>)}
      </div>
    </section>
  );
}
