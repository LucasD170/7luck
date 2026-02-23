import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  // TIMER (exemple)
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 7);

  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  function getTimeLeft() {
    const now = new Date();
    const diff = endDate - now;
    if (diff <= 0) return null;

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }

  useEffect(() => {
  const onScroll = () => {
    setScrolled(window.scrollY > 0);
  };

  window.addEventListener("scroll", onScroll);

  return () => {
    window.removeEventListener("scroll", onScroll);
  };
}, []);

  return (
    <>
      {/* HEADER */}
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <span className="brand">7luck</span>
      </header>

      {/* CONTENU */}
      <div className="page">
        {/* VIDEO FULLSCREEN */}
        <section className="hero">
          <video
            src="/hero.mp4"
            className="video"
            autoPlay
            muted
            loop
            playsInline
          />
        </section>

      {/* TEXTE ÉDITORIAL */}
      <section className="editorial">
        <p>
          7luck is a curated auction platform where rarity, time and desire collide.
          One item. One countdown. One winner.
        </p>
      </section>

      {/* COUNTDOWN IMMENSE */}
      <section className="countdown">
        {timeLeft ? (
          <>
            <div className="countdown-time">
              <span>{timeLeft.days}</span>
              <span>:</span>
              <span>{String(timeLeft.hours).padStart(2, "0")}</span>
              <span>:</span>
              <span>{String(timeLeft.minutes).padStart(2, "0")}</span>
              <span>:</span>
              <span>{String(timeLeft.seconds).padStart(2, "0")}</span>
            </div>
            <div className="countdown-labels">
              <span>Days</span>
              <span>Hours</span>
              <span>Minutes</span>
              <span>Seconds</span>
            </div>
          </>
        ) : (
          <div className="countdown-ended">Auction ended</div>
        )}
    </section>
    
    {/* ARTICLE PREMIUM */}
    <section className="auction">
      <div className="auction-media">
        <img src="/article.jpg" alt="Auction item" />
      </div>

      <div className="auction-info">
        <h3>Limited Edition Piece</h3>
        <p className="auction-subtitle">
          A unique item released once. No restock. No replicas.
        </p>

        <div className="auction-owner">
          <div className="avatar">JD</div>
          <div>
            <span className="owner-label">Current owner</span>
            <span className="owner-name">@john_doe</span>
          </div>
        </div>

        <div className="auction-price">
          <span>Current bid</span>
          <strong>€3,200</strong>
        </div>

        <button className="btn bid">Place bid</button>
        <button className="btn share">Share</button>
      </div>
    </section>
    {/* PREDICTION HEXAGRAMME */}
    <section className="oracle">
      <span className="oracle-title">
        Hexagram 9 — The Taming Power of the Small
      </span>
      <p className="oracle-text">
        Progress is made through restraint rather than force. Small actions, held
        steadily, shape outcomes over time. What is not rushed gains strength.
      </p>
    </section>
    {/* ARCHIVE DES 64 ARTICLES */}
      <section className="archive">
        <h4>Archive</h4>

        <div className="archive-grid">
          {Array.from({ length: 64 }).map((_, index) => (
            <div className="archive-item" key={index}>
              <div className="archive-thumb">
                <img src="/article.jpg" alt={`Archive item ${index + 1}`} />
              </div>
              <div className="archive-info">
                <span className="archive-title">Item #{index + 1}</span>
                <span className="archive-owner">Won by @user</span>
              </div>
            </div>
          ))}
        </div>
      </section>
      </div>
    </>
  );
}