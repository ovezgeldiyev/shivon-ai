import React from "react";
import styles from "../landing.module.scss";
import { instagram, linkedin, shivonIcon, twitter } from "base/SVG";
import FadeLeft from "base/FadeLeft";
import FadeIn from "base/FadeIn";

export default function Contact() {
  return (
    <div className={styles["contact"]}>
      <div className="auto__container">
        <div className={styles["contact__inner"]}>
          <div className={styles["contact__inner-content"]}>
            <FadeLeft delay={0.2}>
              <h6 className="sup">
                {shivonIcon}
                Contact us
              </h6>
            </FadeLeft>
            <FadeLeft delay={0.3}>
              <h2>Let’s get in Touch</h2>
            </FadeLeft>
            <FadeLeft delay={0.4}>
              <p>Fill the form or follow on:</p>
            </FadeLeft>
            <FadeLeft delay={0.5}>
              <div className={styles["contact__inner-social"]}>
                <a href="#">{instagram}</a>
                <a href="#">{twitter}</a>
                <a href="#">{linkedin}</a>
              </div>
            </FadeLeft>
          </div>
          <FadeIn delay={0.2} className={styles["contact__inner-form"]}>
            <div className="input">
              <input type="text" placeholder="Name" required />
            </div>
            <div className="input">
              <input type="email" placeholder="Email" required />
            </div>
            <div className="input">
              <textarea
                name="message"
                id="message"
                placeholder="Your message"
                rows="2"
                cols="3"
              ></textarea>
            </div>
            <button type="submit" className="button secondary big">
              Submit
            </button>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
