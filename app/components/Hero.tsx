import BallTracker from "./BallTracker";

export default function Hero() {
  return (
    <header className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 pb-20 pt-32 sm:px-8 lg:min-h-svh lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pb-12">
      <div className="relative z-10">
        <h1 className="text-display font-extrabold leading-[0.88] tracking-[-0.045em]">
          Riyaz
          <br />
          Maind
        </h1>
        <p className="mt-8 max-w-[24ch] text-lead font-medium leading-snug">
          Software developer in computer vision, backend and data science.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-solid">
            See projects
          </a>
          <a href="#contact" className="btn glass">
            Contact me
          </a>
        </div>
      </div>
      <BallTracker />
    </header>
  );
}
