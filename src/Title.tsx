import Reveal from "./Reveal";

export default function Title() {
  return (
    <section className="title-container section">
      <Reveal variant="fade" immediate delayMs={80}>
        <div className="img-cropper">
          <a
            href="https://www.linkedin.com/in/stephen-john-parsons"
            target="_blank"
          >
            <img
              alt="Stephen Parsons' photo"
              title="Stephen Parsons' photo"
              aria-description="Stephen Parsons at the Presidio in San Francisco, 2024"
              className="stephen-img"
              src="/stephen.jpg"
            ></img>
          </a>
        </div>
      </Reveal>
      <Reveal variant="slideRight" immediate delayMs={220}>
        <div className="header-text">
          <p className="title">Hi, I'm Stephen</p>
          <div className="subtitle">
            <p>I'm a full stack software engineer based in SF, CA.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
