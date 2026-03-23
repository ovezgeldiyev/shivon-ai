import React, { useState } from "react";
import styles from "../landing.module.scss";
import logoName from "assets/images/logo-name.svg";
import { chevronBottom, shivonIcon } from "base/SVG";
import { Link } from "react-router-dom";
import classNames from "classnames";
import FadeIn from "base/FadeIn";
import FadeUp from "base/FadeUp";
import FadeLeft from "base/FadeLeft";

const faqList = [
  {
    id: "1",
    question: "1. How does Lyra improve the recruitment process?",
    answer:
      "Answer: The AI automates candidate sourcing, screening, and interview scheduling, saving time and enhancing hiring accuracy with data-driven insights.",
  },
  {
    id: "2",
    question: "2. Is Lyra customize to fit my company's need?",
    answer:
      "Answer: The AI automates candidate sourcing, screening, and interview scheduling, saving time and enhancing hiring accuracy with data-driven insights.",
  },
  {
    id: "3",
    question: "3. Is Lyra biased?",
    answer:
      "Answer: The AI automates candidate sourcing, screening, and interview scheduling, saving time and enhancing hiring accuracy with data-driven insights.",
  },
  {
    id: "4",
    question: "4. Is Lyra following US state regulations during the interview?",
    answer:
      "Answer: The AI automates candidate sourcing, screening, and interview scheduling, saving time and enhancing hiring accuracy with data-driven insights.",
  },
  {
    id: "5",
    question: "5. Is my personal information secure?",
    answer:
      "Answer: The AI automates candidate sourcing, screening, and interview scheduling, saving time and enhancing hiring accuracy with data-driven insights.",
  },
  {
    id: "6",
    question: "6. How do you use candidate's data?",
    answer:
      "Answer: The AI automates candidate sourcing, screening, and interview scheduling, saving time and enhancing hiring accuracy with data-driven insights.",
  },
];
export default function Faq() {
  const [faq, setFaq] = useState(null);

  return (
    <div className={styles["faq"]}>
      <div className="auto__container">
        <div className={styles["faq__inner"]}>
          <div className={styles["faq__inner-title"]}>
            <FadeLeft delay={0.2}>
              <h6 className="sup">
                {shivonIcon}
                Faq<span>s</span> 
              </h6>
            </FadeLeft>
            <FadeLeft delay={0.3}>
              <h2>Common Questions</h2>
            </FadeLeft>

            <FadeLeft delay={0.4}>
              <p>
                Find answers to your most common questions about our platform.
              </p>
            </FadeLeft>
          </div>
          <div className={styles["faq__inner-row"]}>
            <FadeIn delay={0.2} className={styles["faq__inner-content"]}>
              <div className={styles["faq__inner-logo"]}>{shivonIcon}</div>
              <h3 className="big">Get Started with</h3>
              <div className={styles["faq__inner-name"]}>
                <img src={logoName} alt="" />
              </div>
              <Link to="/" className="button uniq big">
                Get started
              </Link>
            </FadeIn>
            <div className={styles["faq__inner-col"]}>
              {faqList.map((item, index) => {
                return (
                  <FaqItem
                    index={index}
                    {...item}
                    key={index}
                    setFaq={setFaq}
                    faq={faq}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
const FaqItem = (props) => {
  return (
    <FadeUp delay={props.index * 0.1} className={styles["faqItem"]}>
      <div
        className={classNames(styles["faqItem__head"], {
          [styles.active]: props.faq === props.id,
        })}
        onClick={() => {
          if (props.faq !== props.id) {
            props.setFaq(props.id);
          } else {
            props.setFaq(null);
          }
        }}
      >
        <span></span>
        <h5>{props.question}</h5>
        {chevronBottom}
      </div>
      <div
        className={classNames(styles["faqItem__body"], {
          [styles.active]: props.faq === props.id,
        })}
      >
        <p className="big">{props.answer}</p>
      </div>
    </FadeUp>
  );
};
