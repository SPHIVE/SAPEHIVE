import { Icon } from "./Icon";

export function LoginSignup() {
  return (
    <section className="page-shell login-page">
      <div className="container">
        <div className="page-hero center">
          <p className="eyebrow">Choose your path</p>
          <h1>Login / Signup</h1>
          <p>
            Select the account type that matches you. Creator and client flows
            are kept separate so Sapehive stays clear from the first click.
          </p>
        </div>
        <div className="choice-grid">
          <a className="choice-card glass" href="/creators">
            <span className="icon-badge">
              <Icon name="camera" />
            </span>
            <h2>Creator Login / Signup</h2>
            <p>
              For photographers, videographers, cameramen, and video editors who
              want recognition, client access, and growth.
            </p>
            <span className="button button-primary">Continue as Creator</span>
          </a>
          <a className="choice-card glass" href="/clients">
            <span className="icon-badge">
              <Icon name="briefcase" />
            </span>
            <h2>Client Login / Signup</h2>
            <p>
              For clients who want to discover trusted creative professionals
              and manage hiring requests with confidence.
            </p>
            <span className="button button-light">Continue as Client</span>
          </a>
        </div>
      </div>
    </section>
  );
}
