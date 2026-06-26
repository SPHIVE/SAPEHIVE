"use client";

import { useState } from "react";
import { Icon } from "./Icon";

const popularCities = [
  "Motihari",
  "Muzaffarpur",
  "Patna",
  "Varanasi",
  "Lucknow",
  "Prayagraj",
  "Delhi",
  "Mumbai"
];
const categories = ["Photographer", "Videographer", "Cameraman", "Video Editor"];
const pins = [
  { label: "Ghat creator zone", top: "31%", left: "28%" },
  { label: "Event coverage hub", top: "52%", left: "62%" },
  { label: "Editor availability", top: "68%", left: "42%" },
  { label: "Studio cluster", top: "39%", left: "74%" }
];

export type HeroVideoSources = {
  desktopWebm?: string;
  desktopMp4?: string;
  mobileWebm?: string;
  mobileMp4?: string;
};

export function Hero({ videoSources = {} }: { videoSources?: HeroVideoSources }) {
  const [showMap, setShowMap] = useState(false);
  const [selectedPin, setSelectedPin] = useState<string | null>(null);
  const [city, setCity] = useState("Motihari");
  const hasDesktopVideo = Boolean(videoSources.desktopWebm || videoSources.desktopMp4);
  const hasMobileVideo = Boolean(videoSources.mobileWebm || videoSources.mobileMp4);
  const hasHeroVideo = hasDesktopVideo || hasMobileVideo;

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Connect Google Maps Places Autocomplete and creator search APIs here.
    setShowMap(true);
    setSelectedPin(null);
  }

  return (
    <section className="hero" id="home">
      <div className="hero-media" aria-hidden="true">
        {hasDesktopVideo ? (
          <video
            className="hero-video hero-video-desktop"
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            poster="/images/sapehive-varanasi-hero-premium.png"
          >
            {videoSources.desktopWebm ? <source src={videoSources.desktopWebm} type="video/webm" /> : null}
            {videoSources.desktopMp4 ? <source src={videoSources.desktopMp4} type="video/mp4" /> : null}
          </video>
        ) : null}
        {hasMobileVideo ? (
          <video
            className="hero-video hero-video-mobile"
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            poster="/images/sapehive-varanasi-hero-premium.png"
          >
            {videoSources.mobileWebm ? <source src={videoSources.mobileWebm} type="video/webm" /> : null}
            {videoSources.mobileMp4 ? <source src={videoSources.mobileMp4} type="video/mp4" /> : null}
          </video>
        ) : null}
        {!hasHeroVideo ? (
          <div className="hero-cinematic-fallback" aria-hidden="true">
            <span className="river-shimmer" />
            <span className="sun-glow" />
          </div>
        ) : null}
      </div>
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-motion" aria-hidden="true" />
      <div className="container hero-content hero-split">
        <div className="hero-copy">
          <p className="eyebrow">Client Meets With Creator</p>
          <h1>
            Find Your{" "}
            <span>Hive Creator</span>
          </h1>
          <p>
            Discover trusted photographers, videographers, cameramen and editors
            near your location.
          </p>
        </div>

        <div className="hero-search-panel glass">
          <p className="search-kicker">Search. Find. Connect.</p>
          <form className="location-search" onSubmit={handleSearch}>
            <label className="search-field search-field-location">
              <span>Location</span>
              <div>
                <Icon name="map" />
                <input
                  aria-label="Search location"
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                  placeholder="Search city or area"
                />
              </div>
            </label>
            <label className="search-field">
              <span>What are you looking for?</span>
              <select aria-label="Creator category" defaultValue="Photographer">
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </label>
            <button className="button button-primary search-button" type="submit">
              <Icon name="search" />
              Find Hive Creator
            </button>
          </form>
          <div className="popular-searches" aria-label="Popular searches">
            <span>Popular</span>
            {popularCities.map((popularCity) => (
              <button key={popularCity} type="button" onClick={() => setCity(popularCity)}>
                {popularCity}
              </button>
            ))}
          </div>
          {showMap ? (
            <div className="map-preview" aria-label="Creator map preview">
              {/* Replace this UI with Google Maps API once backend creator locations are ready. */}
              <div className="map-river" />
              <div className="map-gridlines" />
              {pins.map((pin) => (
                <button
                  className={selectedPin === pin.label ? "map-pin map-pin-active" : "map-pin"}
                  key={pin.label}
                  type="button"
                  style={{ top: pin.top, left: pin.left }}
                  title={pin.label}
                  aria-label={`Open ${pin.label} preview`}
                  onClick={() => setSelectedPin(pin.label)}
                />
              ))}
              <div className="map-card">
                <strong>{city || "Selected city"}</strong>
                <span>{selectedPin ? "Creator preview placeholder" : "Creator map preview"}</span>
                {selectedPin ? <small>Backend creator profile data will appear here.</small> : null}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
