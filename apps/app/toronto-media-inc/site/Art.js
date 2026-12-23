/* The drawings inside the sample websites. SiteBuilder.module.css strips the fills to make the sketch. */
const O = '#1b1430';
const line = { stroke: O, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' };

const ART = {
  bakery: (
    <g {...line}>
      <path fill="#f3b7ab" stroke="none" d="M20 300h380v60H20z" />
      <path fill="#d98a45" d="M62 232c0-60 58-98 142-98s148 38 148 98c0 42-34 66-74 66H132c-42 0-70-26-70-66z" />
      <path fill="#f7d9a4" d="M118 172c22 12 30 40 24 70M172 150c26 16 36 50 28 92M232 146c26 18 36 54 28 96M290 162c22 16 30 44 24 78" strokeWidth="9" stroke="#f7d9a4" />
      <path fill="#e6a35c" d="M262 298c-10-34 14-62 56-62 44 0 72 24 72 50 0 10-8 14-18 12-10-22-28-30-48-30-22 0-34 12-36 30z" />
      <path fill="none" d="M300 244c6 8 8 16 6 26M330 238c2 10 2 20-2 30M360 246c0 10-4 18-10 26" />
      <path fill="none" d="M150 104c-14-16 14-24 0-42M206 96c-14-16 14-24 0-42M262 104c-14-16 14-24 0-42" />
    </g>
  ),
  dentist: (
    <g {...line}>
      <circle cx="210" cy="206" r="140" fill="#a6ddd3" stroke="none" />
      <path fill="#fff" d="M124 128c22-32 58-24 86-10 28-14 64-22 86 10 26 40 6 90-8 126-10 28-12 74-34 74-24 0-18-66-44-66s-20 66-44 66c-22 0-24-46-34-74-14-36-34-86-8-126z" />
      <path fill="none" d="M150 146c8-14 22-16 36-12" strokeWidth="6" stroke="#a6ddd3" />
      <path fill="none" d="M176 214c18 18 50 18 68 0" strokeWidth="5" />
      <g transform="rotate(34 330 200)"><rect x="318" y="150" width="22" height="196" rx="11" fill="#ff8f7a" /><rect x="312" y="84" width="34" height="62" rx="10" fill="#ff8f7a" /><path fill="#fff" d="M294 90h18v50h-18zM294 107h18M294 123h18" /></g>
    </g>
  ),
  builder: (
    <g {...line}>
      <path fill="#2f6350" stroke="none" d="M0 312h420v50H0z" />
      <path fill="#b9502f" d="M60 178h150v134H60z" /><path fill="#7c2f1b" d="M40 182l95-86 95 86z" /><path fill="#6b2716" d="M164 92h26v44l-26-24z" />
      <path fill="#fbd9a0" d="M88 212h40v44H88zM108 212v44M88 234h40" /><path fill="#f2e6d8" d="M152 226h38v86h-38z" />
      <path fill="#f4efe6" d="M210 206h170v106H210z" /><path fill="#e8663d" d="M200 188h192v18H200z" />
      <path fill="#bfe3ee" d="M230 226h130v86H230zM273 226v86M317 226v86" />
      <path fill="#5fa07f" d="M384 312c-26-4-26-40-4-46 0-28 38-28 38 0 20 8 18 42-4 46z" />
    </g>
  ),
  shop: (
    <g {...line}>
      <path fill="#c3b6fb" stroke="none" d="M10 306h400v56H10z" />
      <path fill="#5a3fd0" d="M142 306c-54-46-58-112-10-154 20-18 26-26 26-46l-10-32h74l-10 32c0 20 6 28 26 46 48 42 44 108-10 154z" /><path fill="#8d78ea" d="M103 226c44 14 120 14 164 0-2 16-6 30-14 42-42 12-92 12-136 0-8-12-12-26-14-42z" /><ellipse cx="185" cy="74" rx="37" ry="9" fill="#2c1d73" />
      <path fill="none" d="M186 72c-6-26 4-44 24-58M184 72c-2-22-14-34-30-42" /><path fill="#ff9d7e" d="M210 14c14-14 30-4 24 10-6 10-22 8-24-10zM154 30c-16-8-14-24 0-24 12 2 12 16 0 24z" />
      <path fill="#ff9d7e" d="M284 242h92v28c0 24-18 36-46 36s-46-12-46-36z" /><ellipse cx="330" cy="242" rx="46" ry="10" fill="#7c2f3f" /><path fill="none" d="M376 252c28-4 28 34-4 32" strokeWidth="6" />
    </g>
  ),
  tours: (
    <g {...line}>
      <circle cx="330" cy="86" r="34" fill="#fff" stroke="none" />
      <path fill="#7fbfe8" d="M30 250v-76h44v76M84 250v-116h42v116M136 250v-60h36v60M262 250v-104h40v104M312 250v-66h48v66" />
      <path fill="#eaf6fe" d="M208 250l7-130h12l7 130z" /><path fill="#eaf6fe" d="M198 112c0-12 46-12 46 0 0 10-10 14-23 14s-23-4-23-14zM221 102V34" />
      <path fill="#0b63a8" stroke="none" d="M0 250h420v112H0z" />
      <path fill="#fff" d="M118 256h170v28H118zM150 228h104v28H150z" /><path fill="#ff7e5f" d="M88 284h238l-28 42H118z" /><path fill="none" d="M170 228v28M192 228v28M214 228v28M236 228v28" />
      <path fill="none" stroke="#b9e1fb" d="M20 340c14-12 28-12 42 0s28 12 42 0M330 344c14-12 28-12 42 0s28 12 42 0M196 350c14-12 28-12 42 0" />
    </g>
  ),
};

export default function Art({ kind }) {
  return <svg viewBox="0 0 420 362" preserveAspectRatio="xMidYMax meet" aria-hidden="true">{ART[kind]}</svg>;
}
