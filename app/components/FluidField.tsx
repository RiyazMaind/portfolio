/* Large cobalt forms with one crisp edge each. The crisp edges matter:
   glass only looks like it bends light when there is an edge to bend. */
export default function FluidField() {
  return (
    <div className="fluid" aria-hidden="true">
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="fluid-1" x1="0.9" y1="0" x2="0.15" y2="0.9">
            <stop offset="0" stopColor="#1a55e6" />
            <stop offset="0.45" stopColor="#0a3fd6" />
            <stop offset="1" stopColor="#030d26" />
          </linearGradient>
          <linearGradient id="fluid-2" x1="0" y1="1" x2="0.9" y2="0.1">
            <stop offset="0" stopColor="#0f48d0" />
            <stop offset="0.5" stopColor="#08309f" />
            <stop offset="1" stopColor="#030d26" />
          </linearGradient>
          <linearGradient id="fluid-3" x1="0.1" y1="0" x2="0.8" y2="1">
            <stop offset="0" stopColor="#1259c0" />
            <stop offset="1" stopColor="#05184d" />
          </linearGradient>
        </defs>
        <path
          className="fluid-a"
          fill="url(#fluid-1)"
          d="M430 -80 C480 120 700 90 730 270 C760 440 590 470 640 620 C690 760 900 700 1120 780 L1120 -80 Z"
        />
        <path
          className="fluid-b"
          fill="url(#fluid-2)"
          d="M-100 520 C80 440 190 540 230 680 C270 820 450 790 520 930 C560 1010 540 1080 520 1120 L-100 1120 Z"
        />
        <path
          className="fluid-b"
          fill="url(#fluid-3)"
          d="M790 420 C880 380 960 450 940 550 C920 650 800 660 760 580 C735 525 740 445 790 420 Z"
        />
      </svg>
    </div>
  );
}
