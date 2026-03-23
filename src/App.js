import React, { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Landing from "./landing/landing";
import "assets/css/main.scss";
import Header from "./base/header/header";
import Footer from "./base/footer/footer";
import { useMotionValue, motion, useSpring } from "framer-motion";
import Lenis from "lenis";
import classNames from "classnames";
export default function App() {
  const { pathname } = useLocation();
  const [active, setActive] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  });
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 50, stiffness: 400 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);
  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 5);
      cursorY.set(e.clientY - 5);
    };
    window.addEventListener("mousemove", moveCursor);
    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);
  const addListener = (ref) => {
    ref.addEventListener("mouseover", () => {
      setActive(true);
    });
    ref.addEventListener("mouseleave", () => {
      setActive(false);
    });
  };
  const removeListener = (ref) => {
    ref.removeEventListener("mouseover", () => {
      setActive(true);
    });
    ref.removeEventListener("mouseleave", () => {
      setActive(false);
    });
  };
  useEffect(() => {
    const image1 = document.getElementById("image1");
    const image2 = document.getElementById("image2");
    addListener(image1);
    addListener(image2);
    return () => {
      removeListener(image1);
      removeListener(image2);
    };
  }, []);
  
  return (
    <>
      <Header />
      <div className="main">
        <Routes>
          <Route path="" element={<Landing />} />
          <Route path="*" element={<Navigate to="/" replace={true} />} />
        </Routes>
      </div>
      <Footer />
      <motion.div
        className={"cursor " + (active ? "active" : "")}
        style={{
          translateX: cursorXSpring,
          translateY: cursorYSpring,
        }}
      >
        <span></span>
      </motion.div>
    </>
  );
}
