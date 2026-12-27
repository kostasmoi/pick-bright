// Country flags drawn on a 36x36 square and cropped to a circle in CSS
const rows = (...c) => c.map((f, i) => <rect y={i * 36 / c.length} width="36" height={36 / c.length} fill={f} />);
const cols = (...c) => c.map((f, i) => <rect x={i * 36 / c.length} width={36 / c.length} height="36" fill={f} />);
const F = {
  GR: () => <><path fill="#fff" d="M0 0h36v36H0z" /><path fill="#0D5EAF" d="M0 0h36v4H0zM0 8h36v4H0zM0 16h36v4H0zM0 24h36v4H0zM0 32h36v4H0zM0 0h20v20H0z" /><path fill="#fff" d="M8 0h4v20H8zM0 8h20v4H0z" /></>,
  NL: () => rows('#AE1C28', '#fff', '#21468B'), BE: () => cols('#1A1A1A', '#FDDA24', '#EF3340'), DE: () => rows('#1A1A1A', '#DD0000', '#FFCE00'),
  PL: () => rows('#fff', '#DC143C'), RO: () => cols('#002B7F', '#FCD116', '#CE1126'),
  UK: () => <><path fill="#012169" d="M0 0h36v36H0z" /><path stroke="#fff" stroke-width="7" d="M0 0l36 36M36 0L0 36" /><path stroke="#C8102E" stroke-width="2.6" d="M0 0l36 36M36 0L0 36" /><path stroke="#fff" stroke-width="11" d="M18 0v36M0 18h36" /><path stroke="#C8102E" stroke-width="6.4" d="M18 0v36M0 18h36" /></>,
};
export const Flag = ({ c }) => { const D = F[c]; return D ? <svg class="flag" viewBox="0 0 36 36" aria-hidden="true"><D /></svg> : null; };
