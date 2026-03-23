import React from "react";
import styles from "../landing.module.scss";
import {
  benefits1,
  benefits2,
  benefits3,
  benefits4,
  shivonIcon,
} from "base/SVG";
import { Link } from "react-router-dom";
import FadeLeft from "base/FadeLeft";
import FadeIn from "base/FadeIn";

const benefitsList = [
  {
    id: "1",
    icon: benefits1,
    title: (
      <>
        Improved Hiring <br />
        Accuracy
      </>
    ),
    text: "Leverage AI-driven insights to identify the best candidates for every role.",
  },
  {
    id: "2",
    icon: benefits2,
    title: "Enhanced Candidate Experience",
    text: "Streamlining recruitment with clear communication and efficient assessments, ensuring a smooth and positive experience for every candidate.",
  },
  {
    id: "3",
    icon: benefits3,
    title: "Unbiased recuritment process",
    text: "Eliminate bias in the recruitment process, ensuring fair, objective, and diverse evaluations for every candidate.",
  },
  {
    id: "4",
    icon: benefits4,
    title: (
      <>
        Time <br />
        Efficiency
      </>
    ),
    text: "Automating the initial screening process to speed up workflows and cut hiring time by up to 50%.",
  },
];
export default function Benefits() {
  return (
    <div className={styles["benefits"]}>
      <div className="auto__container">
        <div className={styles["benefits__inner"]}>
          <div className={styles["benefits__inner-title"]}>
            <FadeLeft delay={0.2}>
              <h6 className="sup">
                {shivonIcon}
                Why
              </h6>
            </FadeLeft>
            <FadeLeft delay={0.3}>
              <h2>The Smarter Way to Recruit Talent</h2>
            </FadeLeft>
            <FadeLeft delay={0.4}>
              <p>
                Choose us for efficient, unbiased, and innovative AI-powered
                recruitment tailored to modern hiring needs.
              </p>
            </FadeLeft>
            <FadeLeft delay={0.5}>
              <Link to="/" className="button primary">
                Get started
              </Link>
            </FadeLeft>
          </div>
          <div className={styles["benefits__inner-row"]}>
            {benefitsList.map((item, index) => {
              return <BenefitsItem index={index} {...item} key={index} />;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
const BenefitsItem = (props) => {
  return (
    <FadeIn delay={props.index * 0.1} className={styles["benefitsItem"]}>
      <div className={styles["benefitsItem__icon"]}>{props.icon}</div>
      <h5>{props.title}</h5>
      <p className="sm">{props.text}</p>
    </FadeIn>
  );
};
