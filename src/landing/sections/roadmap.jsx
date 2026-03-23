import React from "react";
import styles from "../landing.module.scss";
import { shivonIcon } from "base/SVG";
import FadeUp from "base/FadeUp";
import FadeIn from "base/FadeIn";
const roadmapList = [
  {
    id: "1",
    title: "Step 1: Concept & Development",
    text: "Conducted extensive research to identify recruitment pain points and developed the initial product.",
  },
  {
    id: "2",
    title: "Step 2: Beta Testing & Feedback",
    text: "Partnered with 20 companies to pilot the platform, gathering feedback to improve accuracy and usability.",
  },
  {
    id: "3",
    title: "Launch",
    text: "Will realease  the platform publically for global recuriters.",
  },
  {
    id: "4",
    title: "Continuous Improvement",
    text: "Will build streamlined hiring process tool.",
  },
];
export default function Roadmap() {
  return (
    <div className={styles["roadmap"]}>
      <div className="auto__container">
        <div className={styles["roadmap__inner"]}>
          <div className={styles["roadmap__inner-title"]}>
            <FadeUp delay={0.2}>
              <h6 className="sup">
                {shivonIcon}
                Roadmap
              </h6>
            </FadeUp>
            <FadeUp delay={0.2}>
              <h2>Our Journey Toward Innovation</h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p>
                Explore our milestones as we continuously evolve, innovate, and
                refine recruitment solutions for better hiring.
              </p>
            </FadeUp>
          </div>
          <div className={styles["roadmap__inner-col"]}>
            {roadmapList.map((item, index) => {
              return <RoadmapItem index={index} {...item} key={index} />;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
const RoadmapItem = (props) => {
  return (
    <FadeIn delay={props.index * 0.1} className={styles["roadmapItem"]}>
      <div className={styles["roadmapItem__inner"]}>
        <h6>{props.title}</h6>
        <p className="sm">{props.text}</p>
      </div>
    </FadeIn>
  );
};
