import { Icon } from "./Icon";

const services = [
  {
    icon: "camera" as const,
    title: "Photography",
    text: "Book skilled photographers for events, portraits, brand shoots, and memorable moments."
  },
  {
    icon: "video" as const,
    title: "Videography",
    text: "Find video professionals who can capture motion, emotion, and story with polish."
  },
  {
    icon: "film" as const,
    title: "Cameraman",
    note: "Photographer + Videographer",
    text: "Hire versatile camera talent for shoots that need both stills and moving frames."
  },
  {
    icon: "edit" as const,
    title: "Video Editors",
    text: "Connect with editors who shape raw footage into sharp, professional final work."
  }
];

export function Services() {
  return (
    <section className="section section-navy" id="services">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Talent categories</p>
          <h2>Our Services</h2>
        </div>
        <div className="card-grid service-grid">
          {services.map((service) => (
            <article className="feature-card service-card" key={service.title}>
              <span className="icon-badge">
                <Icon name={service.icon} />
              </span>
              <h3>{service.title}</h3>
              {service.note ? <p className="card-note">{service.note}</p> : null}
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
