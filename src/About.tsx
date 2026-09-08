import Reveal from "./Reveal";

export default function About() {
  return (
    <>
      <Reveal variant="slideUp">
        <section className="section info">
          <p className="min-width-col">ABOUT ME</p>
          <div>
            <p>
              Full stack engineer with 7+ years building scalable,
              customer-facing web apps in high-volume and healthcare contexts.
              Deep experience with TypeScript, Node.js, React/Next.js, and AWS.
              Skilled at secure third-party integrations, clinician-facing
              workflows, and using AI tooling and LLM APIs to ship reliable
              product faster.
            </p>
            <br />
            <p>
              Here are some technologies and tools I consider myself an expert
              on:
              <ul>
                <li>TypeScript and JavaScript</li>
                <li>React and Next.js</li>
                <li>Node.js</li>
                <li>AWS (S3, pre-signed URLs)</li>
                <li>HTML/CSS and Accessibility</li>
                <li>Unit and E2E testing, Git</li>
                <li>LLM APIs, prompt engineering, and AI-assisted development</li>
              </ul>
            </p>
            <br />
            <p>
              Click{" "}
              <a href="/resume.pdf" target="_blank">
                here
              </a>{" "}
              for my current resume.
            </p>
          </div>
        </section>
      </Reveal>
      <Reveal variant="slideLeft" delayMs={80}>
        <section className="section info">
          <p className="min-width-col">CONTACT</p>
          <div>
            <p>
              <a href="tel:+17862394770">(786) 239 4770</a>
            </p>
            <p>
              <a href="mailto:stevopar@gmail.com">stevopar@gmail.com</a>
            </p>
          </div>
        </section>
      </Reveal>
    </>
  );
}
