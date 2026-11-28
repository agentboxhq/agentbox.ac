import Mark from './Mark.jsx';

/* The brand on the left and nothing else; the hero carries the download. */
export default function Nav() {
  return (
    <nav className="nv">
      <a className="brand" href="/"><span className="tile"><Mark /></span>Dream</a>
    </nav>
  );
}
