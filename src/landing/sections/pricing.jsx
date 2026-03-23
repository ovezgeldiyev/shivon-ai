import React from "react";
import styles from "../landing.module.scss";
import { shivonIcon } from "base/SVG";
import FadeLeft from "base/FadeLeft";
import FadeIn from "base/FadeIn";
const pricingList = [
  {
    id: "1",
    title: "Basic package",
    price: "Free",
    include: "Includes",
    list: (
      <>
        <li>15 intervierews per month</li>
        <li>Custom interview per recuriter requirements</li>
        <li>Email interview link to candidate</li>
        <li>Candidate profile dashboard</li>
      </>
    ),
    btnText: "Free Trial",
    btnLink: "#",
  },
  {
    id: "2",
    title: "Pro package",
    price: "$10",
    priceDesc: "/interview",
    include: "Includes",
    list: (
      <>
        <li>Unlimited intervierews per month with no commitmnet</li>
        <li>Custom interview per recuriter requirements</li>
        <li>Email interview link to candidate</li>
        <li>Candidate profile dashboard</li>
      </>
    ),
    btnText: "Contact Us",
    btnLink: "#contact",
  },
  {
    id: "3",
    title: "Gold package",
    price: "$7.5",
    priceDesc: "/interview",
    include: "Includes",
    list: (
      <>
        <li>
          Unlimited intervierews per month with 50 interrviews/month commitmnet
        </li>
        <li>Custom interview per recuriter requirements</li>
        <li>Email interview link to candidate</li>
        <li>Candidate profile dashboard</li>
      </>
    ),
    btnText: "Contact Us",
    btnLink: "#contact",
  },
];
export default function Pricing() {
  return (
    <div className={styles["pricing"]}>
      <div className="auto__container">
        <div className={styles["pricing__inner"]}>
          <div className={styles["pricing__inner-title"]}>
            <FadeLeft delay={0.2}>
              <h6 className="sup">
                {shivonIcon}
                pricing
              </h6>
            </FadeLeft>
            <FadeLeft delay={0.3}>
              <h2>Subscription Plans for You</h2>
            </FadeLeft>
            <FadeLeft delay={0.4}>
              <p>
                Whether you need ongoing support or a partner to evolve with
                you, our subscription plans keep your company thriving.
              </p>
            </FadeLeft>
          </div>
          <div className={styles["pricing__inner-row"]}>
            {pricingList.map((item, index) => {
              return <PricingItem index={index} {...item} key={index} />;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
const PricingItem = (props) => {
  return (
    <FadeIn delay={props.index * 0.1} className={styles["pricingItem"]}>
      <h5>{props.title}</h5>
      <h3>
        {props.price}
        <span>{props.priceDesc}</span>
      </h3>
      <h6>{props.include}</h6>
      <ul>{props.list}</ul>
      <a href={props.btnLink} className="button secondary">
        {props.btnText}
      </a>
    </FadeIn>
  );
};
