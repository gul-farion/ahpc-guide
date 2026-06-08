import React from "react";
import "./HeroVideo.css";

/**
 * Full‑screen hero section that plays a muted looping video.
 * The overlay contains a title and optional subtitle.
 * The video source should be placed in `src/assets/` (e.g. hero.mp4).
 */
const HeroVideo = ({ videoSrc, title, subtitle }) => (
  <section className="hero-video">
    <video
      className="hero-video__media"
      src={videoSrc}
      autoPlay
      muted
      loop
      playsInline
    />
    <div className="hero-video__overlay">
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </div>
  </section>
);

export default HeroVideo;
