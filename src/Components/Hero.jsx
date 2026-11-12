import "./Hero.css";
import { useState } from "react";
import ContactModal from "./ContactModal";

function Hero() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  return (
    <section className="hero">
  <div className="hero__content">
    <div className="hero__intro">
    <h1 className="hero__line hero__line--1">
      <span className="hero__hello">Hi,</span>
       I'm <span className="hero__name">Sarah.</span>
    </h1>
    </div>

    
<div className="hero__message">
  <p className="hero__line hero__line--2">
    I'm a <span className="hero__role">Solutions Manager</span>
  </p>

  <p className="hero__line hero__line--3">
    bridging business strategy,
  </p>

  <p className="hero__line hero__line--4">
    technology, and client experience.
  </p>

  <button
    className="hero__line hero__line--5 hero__connect hero__link"
    onClick={() => setIsContactOpen(true)}
  >
    Let's connect
  </button>

<ContactModal
  isOpen={isContactOpen}
  onClose={() => setIsContactOpen(false)}
/>
  </div>
  </div>
</section>
  );
}

export default Hero;