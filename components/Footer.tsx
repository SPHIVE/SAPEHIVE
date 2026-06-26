export function Footer() {
  const groups = [
    { title: "Company", links: [["About Us", "/about"], ["Contact", "/contact"]] },
    { title: "Creators", links: [["Join as Creator", "/creators"], ["Creator Login", "/creators#creator-login"]] },
    { title: "Clients", links: [["Hire Creators", "/clients"], ["Client Login", "/clients#client-login"]] },
    { title: "Support", links: [["WhatsApp", "https://wa.me/910000000000"], ["Email", "mailto:hello@sapehive.com"]] },
    { title: "Legal", links: [["Terms", "/"], ["Privacy", "/"]] }
  ];

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a className="footer-logo" href="/">
            <img
              src="/images/sapehive-original-logo.png"
              alt="Sapehive"
            />
          </a>
          <p>
            India's premium location-based creator marketplace for photographers,
            videographers, cameramen, editors, and clients.
          </p>
          <form className="newsletter" action="#">
            <label>
              <span>Newsletter</span>
              <input type="email" placeholder="Email address" />
            </label>
            <button className="button button-primary" type="submit">Join</button>
          </form>
        </div>
        {groups.map((group) => (
          <div key={group.title}>
            <h3>{group.title}</h3>
            {group.links.map(([label, href]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="container footer-bottom">
        <span>Made with love in India.</span>
        <span>Sapehive - Client Meets With Creator</span>
      </div>
    </footer>
  );
}
