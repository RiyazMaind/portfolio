/* Each drawing shows how the project works, not a screenshot of it. */

/* Overlapping detection tiles, with the tile that found the ball lit. */
function GridDrawing() {
  const path = [
    [60, 70], [110, 82], [160, 102], [210, 130], [260, 166], [310, 210],
    [360, 262], [400, 230], [440, 204], [480, 186],
  ];
  return (
    <svg viewBox="0 0 540 330" className="h-auto w-full" role="img" aria-label="A video frame split into overlapping tiles, with a ball's path and bounce point found across them">
      {[0, 1, 2].flatMap((row) =>
        [0, 1, 2, 3].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={10 + col * 125}
            y={8 + row * 98}
            width="145"
            height="118"
            rx="20"
            fill="#9fd0ff"
            opacity={row === 2 && col === 2 ? 0.5 : 0.13}
          />
        )),
      )}
      {path.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="7" fill="#f5f9ff" />
      ))}
      <circle cx="360" cy="262" r="17" fill="var(--ball)" />
    </svg>
  );
}

/* Two people, one shared route. */
function RouteDrawing() {
  return (
    <svg viewBox="0 0 400 200" className="h-auto w-full" role="img" aria-label="A shared route picking up a second rider on the way">
      <g stroke="#9fd0ff" strokeWidth="16" strokeLinecap="round" opacity="0.2">
        <path d="M20 60 H380 M20 145 H380 M110 15 V185 M265 15 V185" />
      </g>
      <path d="M40 145 H110 V60 H265 V145 H360" fill="none" stroke="#f5f9ff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="40" cy="145" r="15" fill="#f5f9ff" />
      <circle cx="187" cy="60" r="15" fill="#9fd0ff" />
      <circle cx="360" cy="145" r="15" fill="var(--ball)" />
    </svg>
  );
}

/* Price as a line, news sentiment as bars above and below zero. */
function SentimentDrawing() {
  const mood = [18, 34, -22, -38, 14, 42, 30, -16, 26, 46];
  return (
    <svg viewBox="0 0 400 200" className="h-auto w-full" role="img" aria-label="A price line drawn over bars of positive and negative news sentiment">
      {mood.map((m, i) => (
        <rect key={i} x={18 + i * 38} y={m > 0 ? 145 - m : 145} width="24" height={Math.abs(m)} rx="7" fill={m > 0 ? "#9fd0ff" : "var(--ball)"} opacity="0.85" />
      ))}
      <path d="M20 86 C60 80 80 62 110 70 S160 108 190 96 S240 40 275 48 S320 70 345 46 S370 26 384 22" fill="none" stroke="#f5f9ff" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="heading">Projects</h2>

      <article className="glass panel mt-10 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <GridDrawing />
        <div>
          <h3 className="project-title">Cricket ball tracking</h3>
          <p className="mt-4">
            Follows a cricket ball through video with YOLOv8, pose estimation
            and Kalman filtering, then rebuilds its trajectory.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-sky">
            <li>Finds the moment of release from the bowler’s arm movement.</li>
            <li>Searches overlapping grid tiles and merges detections with non-maximum suppression.</li>
            <li>Fits two parabolas to smoothed positions to locate the bounce point.</li>
          </ul>
          <p className="mt-5 text-small text-muted">
            Python, PyTorch, YOLOv8, ONNX, OpenCV, NumPy, SciPy
          </p>
        </div>
      </article>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <article className="glass panel flex flex-col">
          <RouteDrawing />
          <h3 className="project-title mt-8">NearMe</h3>
          <p className="mt-4">
            A community app for sharing rides, posting local tasks and joining
            activities, with real-time chat and activity requests.
          </p>
          <p className="mt-4 text-small text-muted">
            Flutter, Dart, Firebase Authentication, Cloud Firestore
          </p>
          <div className="mt-auto pt-6">
            <a href="https://nearme-6daff.web.app/" target="_blank" rel="noreferrer noopener" className="btn btn-solid">
              Open NearMe
            </a>
          </div>
        </article>

        <article className="glass panel flex flex-col">
          <SentimentDrawing />
          <h3 className="project-title mt-8">CryptoVision</h3>
          <p className="mt-4">
            Predicts cryptocurrency prices from market data combined with the
            sentiment of the news. Reached 59% prediction accuracy.
          </p>
          <p className="mt-4 text-small text-muted">
            Python, Scikit-learn, Pandas, NumPy, FinBERT, Hugging Face
            Transformers, Random Forest, GNews API
          </p>
        </article>
      </div>

      <p className="mt-8">
        <a href="https://github.com/RiyazMaind" target="_blank" rel="noreferrer noopener">
          More on GitHub
        </a>
      </p>
    </section>
  );
}
