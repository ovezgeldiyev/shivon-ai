import React from "react";
import styles from "./landing.module.scss";
import Intro from "./sections/intro";
import Features from "./sections/features";
import About from "./sections/about";
import Benefits from "./sections/benefits";
import Roadmap from "./sections/roadmap";
import Pricing from "./sections/pricing";
import Faq from "./sections/faq";
import Contact from "./sections/contact";
export default function Landing() {
  return (
    <>
      <div className="anchor" id="home"></div>
      <Intro />
      <Features />
      <div className="anchor" id="about"></div>
      <About />
      <Benefits />
      <div className="anchor" id="roadmap"></div>
      <Roadmap />
      <div className="anchor" id="pricing"></div>
      <Pricing />
      <div className="anchor" id="faq"></div>
      <Faq />
      <div className="anchor" id="contact"></div>
      <Contact />
    </>
  );
}
