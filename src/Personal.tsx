import Chess from "./Chess";
import MusicPlayer from "./MusicPlayer";
import Reveal from "./Reveal";

export default function Personal() {
  return (
    <>
      <Reveal variant="slideUp">
        <section className="section info">
          <p className="min-width-col">CHESS</p>
          <div>
            <Chess />
          </div>
        </section>
      </Reveal>
      <Reveal variant="slideRight" delayMs={100}>
        <section className="section info">
          <p className="min-width-col">MUSIC</p>
          <div>
            <p>
              I'm also an avid musician in the Bay Area, having performed at a lot
              of clubs and venues, mainly in SF. Find me performing at Bottom of
              the Hill or the Killowatt regularly!
              <br />
              <p>Listen to some of my original music below.</p>
              <br />
            </p>
            <MusicPlayer />
          </div>
        </section>
      </Reveal>
    </>
  );
}
