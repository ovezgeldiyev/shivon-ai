import React from "react";
import styles from "../landing.module.scss";
import { features1, features2, features3, features4 } from "base/SVG";
import FadeUp from "base/FadeUp";
import FadeLeft from "base/FadeLeft";
const featuresList = [
  {
    id: "1",
    icon: features1,
    title: "AI-enhanced vetting",
    text: "Experience faster and more accurate candidate evaluation.",
  },
  {
    id: "2",
    icon: features2,
    title: "Validated candidate insights",
    text: "Access validated candidate insights for better recuritment decisions.",
  },
  {
    id: "3",
    icon: features3,
    title: "Cheating-proof screening",
    text: "Constantly monitoring user audio and video for enhanced security and integrity.",
  },
  {
    id: "4",
    icon: features4,
    title: "AI-Powered Candidate Matching",
    text: "Automatically match candidates to job descriptions using advanced algorithms that assess skills, experience, and fit.",
  },
];
export default function Features() {
  return (
    <div className={styles["features"]}>
      <div className="auto__container">
        <div className={styles["features__inner"]}>
          <FadeLeft delay={0.1} className={styles["features__inner-title"]}>
            <h3>
              Smart Features, Smarter Hiring <span>with Lyra</span>
            </h3>
          </FadeLeft>
          <div className={styles["features__inner-row"]}>
            {featuresList.map((item, index) => {
              return <FeaturesItem {...item} key={index} index={index} />;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
const FeaturesItem = (props) => {
  return (
    <FadeUp delay={props.index * 0.1} className={styles["featuresItem"]}>
      <div className={styles["featuresItem__icon"]}>{props.icon}</div>
      <h6>{props.title}</h6>
      <p className="sm">{props.text}</p>
    </FadeUp>
  );
};
