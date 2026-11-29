import { useState } from "react";

const assets = "/assets";

function Logo({ footer = false }) {
  return (
    <a className={`brand${footer ? " brand-footer" : ""}`} href="#top" aria-label="RoomMate home">
      <img src={`${assets}/${footer ? "9101d" : "84aa1"}.svg`} alt="" />
      <span>RoomMate</span>
    </a>
  );
}

function Arrow() {
  return <span className="arrow" aria-hidden="true">↗</span>;
}

function Button({ children, href = "#roommates", className = "" }) {
  return (
    <a className={`button ${className}`} href={href}>
      <span>{children}</span>
      <Arrow />
    </a>
  );
}

function SectionLabel({ children }) {
  return <p className="eyebrow">{children}</p>;
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header" id="top">
      <div className="header-inner content-width">
        <Logo />
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav
          className={`main-nav${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#why-roommate" onClick={() => setMenuOpen(false)}>Why RoomMate</a>
          <a href="#roommates" onClick={() => setMenuOpen(false)}>Find roommates</a>
        </nav>
        <Button className="header-cta" href="#get-started">Get started</Button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-layout content-width">
        <div className="hero-copy">
          <SectionLabel>GOOD ROOMMATES. GREAT CHAPTERS.</SectionLabel>
          <h1>
            Find your
            <br />
            perfect
            <br />
            <span>roommate</span>
          </h1>
          <p className="hero-description">
            Find a roommate who matches your lifestyle, habits and budget.
            Make a shared place feel like home.
          </p>
          <Button className="hero-cta">Find my roommate</Button>
          <div className="trust-row">
            <div className="avatar-stack" aria-hidden="true">
              <img src={`${assets}/015d3.png`} alt="" />
              <img src={`${assets}/cd4d3.png`} alt="" />
              <img src={`${assets}/acb84.png`} alt="" />
            </div>
            <div>
              <strong>Made for student life</strong>
              <span>Your people. Your pace. Your place.</span>
            </div>
          </div>
        </div>

        <div className="hero-art" aria-label="Roommates sharing a home">
          <img className="hero-orbit" src={`${assets}/8740b.svg`} alt="" />
          <span className="red-asterisk hero-star" aria-hidden="true" />
          <figure className="hero-photo">
            <img src={`${assets}/b009f.png`} alt="Students sharing a bright, welcoming home" />
          </figure>
          <div className="match-score floating-card">
            <strong>96%</strong>
            <span>compatibility</span>
            <span className="score-heart" aria-hidden="true">
              <img src={`${assets}/1aa02.svg`} alt="" />
              <span>♡</span>
            </span>
          </div>
          <div className="vibe-tags" aria-label="Example shared habits">
            <span>✓&nbsp; Clean</span>
            <span>✓&nbsp; Study-focused</span>
            <span>✓&nbsp; Quiet lifestyle</span>
          </div>
          <div className="match-preview floating-card">
            <img src={`${assets}/015d3.png`} alt="" />
            <div>
              <strong>You two could click.</strong>
              <span>A shared space. A shared vibe.</span>
              <small>New match</small>
            </div>
          </div>
          <div className="home-caption floating-card">A little more you. A lot more home.</div>
        </div>
      </div>
      <div className="hero-foot content-width">
        <span>LESS SCROLLING. MORE BELONGING.</span>
        <span>Built around the way you actually live&nbsp; ↗</span>
      </div>
    </section>
  );
}

const steps = [
  {
    number: "01",
    title: "Create your profile",
    text: "Tell us about your lifestyle, budget and preferences.",
  },
  {
    number: "02",
    title: "Find your match",
    text: "Discover people who share your habits and interests.",
  },
  {
    number: "03",
    title: "Connect & move in",
    text: "Start a conversation and find your future roommate.",
  },
];

function StepIllustration({ number }) {
  if (number === "01") {
    return (
      <div className="step-illustration profile-setup">
        <div className="setup-window">
          <img src={`${assets}/015d3.png`} alt="" />
          <div className="setup-progress">
            <strong>A little about you</strong>
            <span><i /></span>
          </div>
          <div className="setup-tags"><span>Early bird</span><span>Tidy space</span></div>
        </div>
      </div>
    );
  }

  if (number === "02") {
    return (
      <div className="step-illustration match-illustration">
        <img src={`${assets}/cd4d3.png`} alt="" />
        <img src={`${assets}/acb84.png`} alt="" />
        <span className="match-heart" aria-hidden="true">
          <img src={`${assets}/a2fc9.svg`} alt="" />
          <span>♡</span>
        </span>
        <span className="match-pill">96% · It’s a match</span>
      </div>
    );
  }

  return (
    <div className="step-illustration chat-illustration">
      <div className="chat-window">
        <img src={`${assets}/acb84.png`} alt="" />
        <span>Hey! Coffee before we move in?</span>
        <p>That sounds like a plan ☺</p>
      </div>
      <span className="chat-check" aria-hidden="true">
        <img src={`${assets}/d0039.svg`} alt="" />
        <span>✓</span>
      </span>
    </div>
  );
}

function HowItWorks() {
  return (
    <section className="how-section section-pad" id="how-it-works">
      <div className="content-width">
        <SectionLabel>01 / HOW IT WORKS</SectionLabel>
        <div className="section-heading-row">
          <h2>Your next chapter,<br />in three simple steps.</h2>
          <p>Finding the right person should feel exciting. Not like another chore.</p>
        </div>
        <div className="steps-grid">
          {steps.map((step) => (
            <article className="step-card" key={step.number}>
              <div className="step-card-top">
                <span>{step.number}</span>
                <Arrow />
              </div>
              <StepIllustration number={step.number} />
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const reasons = [
  {
    number: "01",
    title: "Lifestyle compatibility",
    text: "Early lectures or late-night ideas? Find someone who gets your rhythm.",
    icon: "↔",
    asset: "1aa02.svg",
  },
  {
    number: "02",
    title: "Shared expectations",
    text: "Talk budgets, guests and the washing-up before you share the space.",
    icon: "☷",
    asset: "08305.svg",
  },
  {
    number: "03",
    title: "Student community",
    text: "Find someone you feel comfortable sharing your everyday life with.",
    icon: "♡",
    asset: "39b88.svg",
  },
];

function WhyRoommate() {
  return (
    <section className="why-section section-pad" id="why-roommate">
      <div className="content-width">
        <SectionLabel>02 / WHY ROOMMATE</SectionLabel>
        <div className="why-heading-row">
          <h2>More than just<br />finding a room.</h2>
          <p>It’s finding your kind of everyday.</p>
        </div>
        <div className="why-content">
          <div className="lifestyle-story">
            <img className="lifestyle-photo" src={`${assets}/b009f.png`} alt="Roommates enjoying their shared home" />
            <span className="photo-caption">The best part? Feeling at home.</span>
            <div className="profile-note">
              <img src={`${assets}/acb84.png`} alt="" />
              <strong>Same wavelength.</strong>
            </div>
            <div className="compatibility-note">
              <span>YOUR EVERYDAY, ALIGNED</span>
              <strong>92%</strong>
              <b>Lifestyle match</b>
              <i><span /></i>
            </div>
          </div>
          <div className="reason-list">
            {reasons.map((reason) => (
              <article className="reason-row" key={reason.number}>
                <div className="reason-icon">
                  <img src={`${assets}/${reason.asset}`} alt="" />
                  <span aria-hidden="true">{reason.icon}</span>
                </div>
                <div>
                  <h3>{reason.title}</h3>
                  <p>{reason.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const features = [
  { title: "Lifestyle-first", text: "Match based on lifestyle.", icon: "↔", asset: "01e5f.svg" },
  { title: "Habits, out in the open", text: "Compare living habits.", icon: "☷", asset: "08305.svg" },
  { title: "On the same budget", text: "Find similar student budgets.", icon: "€", asset: "1aa02.svg" },
  { title: "Your campus people", text: "Connect with a student community.", icon: "☺", asset: "39b88.svg" },
];

function FeatureStrip() {
  return (
    <section className="feature-section" aria-label="RoomMate features">
      <div className="features-grid content-width">
        {features.map((feature) => (
          <article className="feature-item" key={feature.title}>
            <span className="feature-symbol">
              <img src={`${assets}/${feature.asset}`} alt="" />
              <span aria-hidden="true">{feature.icon}</span>
            </span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
      </div>
      <div className="content-width feature-divider" />
    </section>
  );
}

const profiles = [
  {
    name: "Maya",
    age: 21,
    university: "University of Manchester",
    score: "96%",
    tags: ["Clean", "Study-focused"],
    interests: "Coffee · Design · Weekend walks",
    image: "015d3.png",
  },
  {
    name: "Alex",
    age: 22,
    university: "University of Leeds",
    score: "94%",
    tags: ["Early bird", "Quiet lifestyle"],
    interests: "Cooking · Running · Film nights",
    image: "cd4d3.png",
  },
  {
    name: "Sofia",
    age: 20,
    university: "University of Bristol",
    score: "92%",
    tags: ["Sociable", "Tidy space"],
    interests: "Art · Travel · Discovering cafés",
    image: "acb84.png",
  },
];

function ProfileCard({ profile }) {
  return (
    <article className="roommate-card">
      <div className="roommate-photo-wrap">
        <img className="roommate-photo" src={`${assets}/${profile.image}`} alt={`${profile.name}, an illustrative student profile`} />
        <span className="match-label">{profile.score} match</span>
        <span className="save-heart" aria-hidden="true">
          <img src={`${assets}/4f510.svg`} alt="" />
          <span>♡</span>
        </span>
      </div>
      <div className="roommate-details">
        <div className="roommate-name">
          <h3>{profile.name}, {profile.age}</h3>
          <Arrow />
        </div>
        <p className="university">{profile.university}</p>
        <div className="trait-list">
          {profile.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <div className="interests">{profile.interests}</div>
      </div>
    </article>
  );
}

function RoommateProfiles() {
  return (
    <section className="profiles-section section-pad" id="roommates">
      <div className="content-width">
        <SectionLabel>03 / MEET YOUR MATCH</SectionLabel>
        <div className="section-heading-row profiles-heading">
          <h2>Good people.<br />Better living.</h2>
          <div>
            <p>Meet students who share your lifestyle, interests and living preferences.</p>
            <small>ILLUSTRATIVE PROFILES · MATCH SCORES ARE EXAMPLES</small>
          </div>
        </div>
        <div className="profiles-grid">
          {profiles.map((profile) => <ProfileCard profile={profile} key={profile.name} />)}
        </div>
        <div className="profiles-action">
          <Button>Explore all roommates</Button>
        </div>
      </div>
    </section>
  );
}

const stories = [
  {
    quote: "Someone who gets my study schedule. And my need for a quiet night in. That’s my kind of flatmate.",
    name: "Maya",
    role: "Design student · illustrative story",
    image: "015d3.png",
  },
  {
    quote: "Same budget. Same standards. Way fewer awkward conversations.",
    name: "Alex",
    role: "Engineering student · illustrative story",
    image: "cd4d3.png",
  },
  {
    quote: "A shared flat should feel like home. Not just somewhere to sleep.",
    name: "Sofia",
    role: "Arts student · illustrative story",
    image: "acb84.png",
  },
];

function StudentStories() {
  return (
    <section className="stories-section section-pad">
      <div className="content-width">
        <SectionLabel>04 / LIFE WITH YOUR KIND OF PEOPLE</SectionLabel>
        <h2>A place to belong.</h2>
        <p className="stories-note">Illustrative student stories — not verified customer reviews</p>
        <div className="stories-grid">
          {stories.map((story) => (
            <article className="quote-card" key={story.name}>
              <span className="quote-mark" aria-hidden="true">“</span>
              <blockquote>“{story.quote}”</blockquote>
              <div className="quote-author">
                <img src={`${assets}/${story.image}`} alt="" />
                <div><strong>{story.name}</strong><span>{story.role}</span></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section className="cta-section" id="get-started">
      <div className="cta-panel content-width">
        <div className="cta-copy">
          <SectionLabel>A NEW CHAPTER STARTS WITH A HELLO.</SectionLabel>
          <h2>Ready to find<br />your roommate?</h2>
          <p>Find your people. Make yourself at home.</p>
          <Button className="cta-button">Find my roommate</Button>
        </div>
        <div className="cta-art" aria-hidden="true">
          <img className="cta-orbit" src={`${assets}/495de.svg`} alt="" />
          <span className="red-asterisk cta-star" aria-hidden="true" />
          <div className="polaroid polaroid-one">
            <img src={`${assets}/015d3.png`} alt="" />
            <span>Hey, roomie!</span>
          </div>
          <div className="polaroid polaroid-two">
            <img src={`${assets}/acb84.png`} alt="" />
            <span>Let’s move in.</span>
          </div>
          <span className="cta-heart">
            <img src={`${assets}/48fbb.svg`} alt="" />
            <span>♡</span>
          </span>
          <span className="cta-art-caption">Your kind of home.</span>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main content-width">
        <div className="footer-brand">
          <Logo footer />
          <p>Better roommates.<br />A better everyday.</p>
        </div>
        <div className="footer-links">
          <div><h3>Product</h3><a href="#why-roommate">About</a><a href="#roommates">Find roommates</a><a href="#how-it-works">How it works</a></div>
          <div><h3>Support</h3><a href="#get-started">FAQ</a><a href="#get-started">Contact us</a><a href="#get-started">Safety tips</a></div>
          <div><h3>Legal</h3><a href="#get-started">Privacy Policy</a><a href="#get-started">Terms of Service</a></div>
        </div>
      </div>
      <div className="footer-bottom content-width">
        <span>© RoomMate. Made for your next chapter.</span>
        <span>Find your people. Feel at home.&nbsp; ↗</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="page-shell">
      <Navigation />
      <main>
        <Hero />
        <HowItWorks />
        <WhyRoommate />
        <FeatureStrip />
        <RoommateProfiles />
        <StudentStories />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}
