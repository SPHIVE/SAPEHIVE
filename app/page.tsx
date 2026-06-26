import fs from "node:fs";
import path from "node:path";
import { About } from "@/components/About";
import { Hero, type HeroVideoSources } from "@/components/Hero";
import { OfferCards } from "@/components/OfferCards";
import { Services } from "@/components/Services";
import { Icon } from "@/components/Icon";

function getHeroVideoSources(): HeroVideoSources {
  const videoDir = path.join(process.cwd(), "public", "videos");
  const candidates = {
    desktopWebm: "/videos/varanasi-ghats-hero-4k.webm",
    desktopMp4: "/videos/varanasi-ghats-hero-4k.mp4",
    mobileWebm: "/videos/varanasi-ghats-hero-mobile.webm",
    mobileMp4: "/videos/varanasi-ghats-hero-mobile.mp4"
  };

  return Object.fromEntries(
    Object.entries(candidates).filter(([, publicPath]) =>
      fs.existsSync(path.join(videoDir, path.basename(publicPath)))
    )
  ) as HeroVideoSources;
}

export default function Home() {
  const heroVideoSources = getHeroVideoSources();

  return (
    <>
      <Hero videoSources={heroVideoSources} />
      <section className="floating-cta-section" aria-label="Sapehive quick actions">
        <div className="container floating-cta glass">
          <a className="quick-action" href="/creators">
            <Icon name="spark" />
            <span>Join as Creator</span>
          </a>
          <a className="quick-action" href="/clients">
            <Icon name="briefcase" />
            <span>Join as Client</span>
          </a>
          <a className="quick-action" href="/creators#creator-login">
            <Icon name="user" />
            <span>Login as Creator</span>
          </a>
          <a className="quick-action" href="/clients#client-login">
            <Icon name="user" />
            <span>Login as Client</span>
          </a>
        </div>
      </section>
      <Services />
      <OfferCards />
      <section className="section earn-section" id="earn">
        <div className="container earn-grid">
          <div className="earn-copy">
            <p className="eyebrow">India's creator economy</p>
            <h2>Earn With Sapehive</h2>
            <h3>Turn Your Passion Into Profession.</h3>
            <p className="section-copy">
              Sapehive empowers India's photographers, videographers, cameramen
              and editors by connecting them with real clients and creating
              better earning opportunities.
            </p>
            <a className="button button-primary large-cta" href="/creators">
              <Icon name="spark" />
              Join as Creator
            </a>
          </div>
          <div className="creator-work-visual" aria-label="Indian creator working visual">
            <div className="creator-work-media" aria-hidden="true" />
            <div className="career-card-grid">
            {[
              "Work On Your Terms",
              "Reach More Clients",
              "Build Your Brand",
              "Grow Your Income",
              "Be Recognized",
              "Create Your Future"
            ].map((item) => (
              <article className="career-card glass" key={item}>
                <Icon name="star" />
                <h3>{item}</h3>
              </article>
            ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section final-cta-gold">
        <div className="container cta-panel">
          <p className="eyebrow">Client Meets With Creator</p>
          <h2>Ready To Find Your Hive?</h2>
          <div className="button-row">
            <a className="button button-dark" href="/creators">
              <Icon name="user" />
              Join as Creator
            </a>
            <a className="button button-light" href="/clients">
              <Icon name="briefcase" />
              Hire a Creator
            </a>
          </div>
        </div>
      </section>
      <About compact />
    </>
  );
}
