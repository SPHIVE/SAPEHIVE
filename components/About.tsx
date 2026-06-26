import { Icon } from "./Icon";

const aboutBlocks = [
  {
    title: "Our Mission",
    text: "Create direct opportunity for India's creative professionals and make trusted hiring simple for clients."
  },
  {
    title: "Our Vision",
    text: "Build a respected creator marketplace where talent, trust, and local discovery can grow together."
  },
  {
    title: "Why Sapehive Exists",
    text: "Many skilled creators still depend on scattered referrals. Sapehive gives them a professional home."
  },
  {
    title: "Founder Vision",
    text: "Make Sapehive the professional identity layer for India's next generation of visual creators."
  },
  {
    title: "Client Meets With Creator",
    text: "The platform is designed around one clear promise: the right client should meet the right creator faster."
  }
];

const timeline = [
  "Creators build professional profiles",
  "Clients search by location and requirement",
  "Sapehive prepares trusted discovery and direct connection"
];

export function About({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? "section about-section compact-about" : "section about-section"}>
      <div className="container about-grid">
        <div>
          <p className="eyebrow">About Sapehive</p>
          <h1>{compact ? "Built for India's creative workforce" : "About Us"}</h1>
          <p className="section-copy">
            Sapehive is a creator-client connection platform built to empower
            photographers, videographers, cameramen, and editors. Our mission is
            to give creative professionals the recognition, opportunities, and
            respect they deserve while helping clients find trusted talent
            easily.
          </p>
          {!compact ? (
            <a className="button button-primary" href="/creators">
              <Icon name="spark" />
              Start as a Creator
            </a>
          ) : null}
          {!compact ? (
            <div className="timeline" aria-label="Sapehive product timeline">
              {timeline.map((item, index) => (
                <div className="timeline-item" key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <div className="about-cards">
          {aboutBlocks.map((block) => (
            <article className="feature-card light-card" key={block.title}>
              <h3>{block.title}</h3>
              <p>{block.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
