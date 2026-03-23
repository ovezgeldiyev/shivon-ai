import React from "react";
import styles from "../landing.module.scss";
import screen1 from "assets/images/about/1.png";
import screen2 from "assets/images/about/2.mp4";
import { shivonIcon } from "base/SVG";
import FadeUp from "base/FadeUp";
import FadeIn from "base/FadeIn";
import FadeLeft from "base/FadeLeft";
import FadeRight from "base/FadeRight";
const aboutList = [
  {
    id: "1",
    image: screen1,
    title: "AI Powered Candidate Screening",
    text: "Our AI screens candidates with diverse range of questions, capturing responses and recording video to provide recruiters with a clear view of each candidate's abilities.",
  },
  {
    id: "2",
    image: screen2,
    title: "Comprehensive Candidate Profiles",
    text: "Validated AI-generated candidate profiles that highlight work experience, behavioral insights, and career goals, offering a comprehensive view of each candidate.",
    reverse: true,
  },
];
export default function About() {
  return (
    <div className={styles["about"]}>
      <div className="auto__container">
        <div className={styles["about__inner"]}>
          <div className={styles["about__inner-title"]}>
            <FadeUp delay={0.2}>
              <h6 className="sup">
                {shivonIcon}
                How It Works:
              </h6>
            </FadeUp>
            <FadeUp delay={0.3}>
              <h2>Simplifying Your Hiring Journey</h2>
            </FadeUp>
            <FadeUp delay={0.4}>
              <p>
                AI-powered candidate sourcing and search for recruiters.
                Simplify your hiring process with our automated solutions.
              </p>
            </FadeUp>
          </div>
          <div className={styles["about__inner-col"]}>
            {aboutList.map((item, index) => {
              return <AboutItem {...item} key={index} />;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
const AboutItem = (props) => {
  return (
    <div className={styles["aboutItem"]}>
      {props.reverse ? (
        <>
          <FadeIn delay={0.2} className={styles["aboutItem__image"]}>
            <div className={styles["aboutItem__image-inner"]}>
              <video
                src={props.image}
                muted
                loop
                autoPlay
                playsInline
                disablePictureInPicture
                id="image2"
              ></video>
            </div>
          </FadeIn>
          <div className={styles["aboutItem__content"]}>
            <FadeRight delay={0.2}>
              <h4>{props.title}</h4>
            </FadeRight>
            <FadeRight delay={0.4}>
              <p>{props.text}</p>
            </FadeRight>
          </div>
        </>
      ) : (
        <>
          <div className={styles["aboutItem__content"]}>
            <FadeLeft delay={0.2}>
              <h4>{props.title}</h4>
            </FadeLeft>
            <FadeLeft delay={0.4}>
              <p>{props.text}</p>
            </FadeLeft>
          </div>
          <FadeIn delay={0.2} className={styles["aboutItem__image"]}>
            <div className={styles["aboutItem__image-inner"]}>
              <img src={props.image} alt="" id="image1" />
            </div>
          </FadeIn>
        </>
      )}
    </div>
  );
};
