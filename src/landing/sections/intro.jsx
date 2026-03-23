import React, { useState } from "react";
import styles from "../landing.module.scss";
import { Link } from "react-router-dom";
import poster from "assets/images/intro.png";
import shape from "assets/images/intro-shape.svg";
import { playIcon, shivonIcon } from "base/SVG";
import FadeLeft from "base/FadeLeft";
import FadeIn from "base/FadeIn";

export default function Intro() {
  const [showFrame, setShowFrame] = useState(false);
  return (
    <div className={styles["intro"]}>
      <div className={styles["intro__shape"]}>
        <img src={shape} alt="" />
      </div>
      <div className="auto__container">
        <div className={styles["intro__inner"]}>
          <div className={styles["intro__inner-content"]}>
            <FadeLeft delay={0.2}>
              <h6 className="sup">
                {shivonIcon}
                Revolutionize
              </h6>
            </FadeLeft>
            <FadeLeft delay={0.3}>
              {" "}
              <h1>
                Your Recruitment Process with <span>Lyra</span>
              </h1>{" "}
            </FadeLeft>
            <FadeLeft delay={0.4}>
              <p>
                AI-powered video vetting of candidates based on requriter's
                custom requirements. Accelarate your hiring process with our AI
                assistant.
              </p>
            </FadeLeft>
            <FadeLeft delay={0.5}>
              <Link to="/" className="button primary">
                Get started
              </Link>
            </FadeLeft>
          </div>
          <FadeIn delay={0.2} className={styles["introVideo__outer"]}>
            <div className={styles["introVideo"]}>
              {!showFrame && (
                <>
                  <button
                    type="button"
                    className={styles["introVideo__play"]}
                    onClick={() => setShowFrame(true)}
                  >
                    {playIcon}
                  </button>
                  <div className={styles["introVideo__poster"]}>
                    <img src={poster} alt="" />
                  </div>
                </>
              )}

              {/* remove button and poster on click and activate iframe */}
              {showFrame && (
                <iframe
                  width="560"
                  height="315"
                  src="https://www.youtube.com/embed/A5u66HHuPZc?si=evE0Cffv9R-q_Wh7"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                ></iframe>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
