import { Icon } from "./Icon";

const creatorOffers = [
  {
    icon: "star" as const,
    title: "Creator Recognition",
    text: "Get the respect and visibility your talent deserves."
  },
  {
    icon: "search" as const,
    title: "Direct Client Access",
    text: "Connect directly with clients without unnecessary middlemen."
  },
  {
    icon: "chart" as const,
    title: "Career Growth",
    text: "Grow your creative career with better opportunities."
  },
  {
    icon: "shield" as const,
    title: "Verified Identity",
    text: "Prepare your profile for trusted identity checks as Sapehive grows."
  }
];

const clientOffers = [
  {
    icon: "shield" as const,
    title: "Trusted Talent",
    text: "Find skilled and verified creative professionals."
  },
  {
    icon: "clock" as const,
    title: "Fast Hiring",
    text: "Quickly discover creators based on your need and location."
  },
  {
    icon: "heart" as const,
    title: "Quality Work",
    text: "Hire creators who can deliver professional results."
  }
];

export function OfferCards() {
  return (
    <section className="section offer-section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Built for both sides</p>
          <h2>What Sapehive Offers</h2>
        </div>
        <div className="offer-layout">
          <div className="offer-glass-panel glass">
            <h3 className="group-title">For Creators</h3>
            <div className="offer-grid">
              {creatorOffers.map((offer) => (
                <article className="feature-card" key={offer.title}>
                  <span className="icon-badge">
                    <Icon name={offer.icon} />
                  </span>
                  <h4>{offer.title}</h4>
                  <p>{offer.text}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="offer-glass-panel glass">
            <h3 className="group-title">For Clients</h3>
            <div className="offer-grid">
              {clientOffers.map((offer) => (
                <article className="feature-card" key={offer.title}>
                  <span className="icon-badge">
                    <Icon name={offer.icon} />
                  </span>
                  <h4>{offer.title}</h4>
                  <p>{offer.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
