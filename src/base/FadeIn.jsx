import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function FadeIn({ children, delay, className }) {
  const [ref, inView, entry] = useInView({
    threshold: 0.5,
    triggerOnce: false,
  });
  return (
    <motion.div
      animate={inView ? "visible" : "hidden"}
      variants={{
        visible: { opacity: 1 },
        hidden: {
          opacity: 0,
        },
      }}
      ref={ref}
      transition={{
        delay: delay,
        duration: 0.6,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
