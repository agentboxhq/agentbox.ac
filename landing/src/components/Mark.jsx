/* Dream's mark: a pixel moon, deep orange at its top tip and pale at its foot. The same moon as the
   app's renderer/src/assets/dream-mark.svg, one row of square pixels per line, each row one shade. */
const SHADES = ['#C94A12', '#E0561A', '#EE6018', '#F0702E', '#F28046', '#F49260', '#F6A57C'];
const ROWS = [
  [8.75, 0, [31.25, 37.5]],
  [15, 0, [18.75, 25, 31.25]],
  [21.25, 1, [12.5, 18.75, 25, 31.25]],
  [27.5, 1, [6.25, 12.5, 18.75, 25]],
  [33.75, 2, [6.25, 12.5, 18.75, 25]],
  [40, 2, [6.25, 12.5, 18.75, 25]],
  [46.25, 3, [6.25, 12.5, 18.75, 25, 31.25]],
  [52.5, 3, [6.25, 12.5, 18.75, 25, 31.25]],
  [58.75, 4, [6.25, 12.5, 18.75, 25, 31.25, 37.5, 87.5]],
  [65, 4, [6.25, 12.5, 18.75, 25, 31.25, 37.5, 43.75, 81.25, 87.5]],
  [71.25, 5, [12.5, 18.75, 25, 31.25, 37.5, 43.75, 50, 56.25, 62.5, 68.75, 75, 81.25]],
  [77.5, 5, [12.5, 18.75, 25, 31.25, 37.5, 43.75, 50, 56.25, 62.5, 68.75, 75, 81.25]],
  [83.75, 6, [18.75, 25, 31.25, 37.5, 43.75, 50, 56.25, 62.5, 68.75, 75]],
  [90, 6, [31.25, 37.5, 43.75, 50, 56.25, 62.5]],
];

export default function Mark({ className = '' }) {
  return (
    <svg className={className ? `mk ${className}` : 'mk'} viewBox="5.5 5.5 89 89" aria-label="Dream">
      {ROWS.map(([y, shade, xs]) => xs.map(x => <rect key={`${x}-${y}`} x={x} y={y - 2.5} width="6.6" height="6.6" fill={SHADES[shade]} />))}
    </svg>
  );
}
