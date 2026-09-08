import Reveal from "./Reveal";

export default function Experience() {
  return (
    <Reveal variant="fade">
      <section className="section info">
        <p className="min-width-col">EXPERIENCE</p>
        <div>
          <Reveal variant="slideLeft" delayMs={40}>
            <div className="experience-item">
              <p>Senior Software Engineer, RVOHealth</p>
              <br />
              <p>2025–Present</p>
              <br />
              <ul>
                <li>
                  Integrated Azure AD B2C OAuth into a greenfield Next.js app,
                  enabling SSO across domains and increasing retention by 7%.
                </li>
                <li>
                  Designed Zoom session recording persistence in S3 and secure
                  health-coach access via time-limited AWS pre-signed URLs,
                  balancing easy playback with least-privilege media access.
                </li>
                <li>
                  Built and maintained GitHub Actions + Netlify CI/CD and git
                  practices that kept the team on production release dates.
                </li>
                <li>
                  Mentored junior engineers on clean code, DRY design, small
                  functions, and avoiding side effects.
                </li>
              </ul>
            </div>
          </Reveal>
          <Reveal variant="slideRight" delayMs={80}>
            <div className="experience-item">
              <p>Software Engineer, Asurion</p>
              <br />
              <p>2018–2024</p>
              <br />
              <ul>
                <li>
                  Developed enterprise customer-facing applications with 99.9%
                  uptime, scaling to 10,000+ claims filed per day.
                </li>
                <li>
                  Improved authentication with third-party integrations,
                  increasing throughput by 10% via A/B testing and metrics
                  monitoring.
                </li>
                <li>
                  Added a Node.js caching layer that reduced API latency from up
                  to ~4s to ~200ms.
                </li>
                <li>
                  Collaborated with product and operations to deliver reliable,
                  high-impact user journeys under real production load.
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </Reveal>
  );
}
