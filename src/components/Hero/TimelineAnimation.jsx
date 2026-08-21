import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

import { timelineSteps } from "./heroData";
import redCar from "../../assets/red_car.jpg";
import timelineLine from "../../assets/timeline-line-dashed.svg";

const DOT_COUNT = 4;
const INTRO_HOLD = 1500;
const TRANSITION_DURATION = 1500;
const DOT_HOLD = 2500;
const MOVE_DURATION = 1800;
const BLINK_DURATION = 2000;
const SHRINK_DURATION = 1000;

const TimelineAnimation = ({ onTimelineComplete }) => {
  const [phase, setPhase] = useState("intro");
  const [activeIndex, setActiveIndex] = useState(0);
  const [blinking, setBlinking] = useState(false);
  const [shrinking, setShrinking] = useState(false);

  const positions = useMemo(() => {
    const SVG_WIDTH = 1127;
    const LINE_START = 69.6616;
    const LINE_WIDTH = 987;

    return Array.from({ length: DOT_COUNT }, (_, index) => {
      const x =
        LINE_START + (LINE_WIDTH / (DOT_COUNT - 1)) * index;

      return `${(x / SVG_WIDTH) * 100}%`;
    });
  }, []);

  const steps = useMemo(
    () => timelineSteps.slice(0, DOT_COUNT),
    []
  );

  useEffect(() => {
    if (phase !== "intro") return;

    const timer = window.setTimeout(() => {
      setPhase("transition");
    }, INTRO_HOLD);

    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "transition") return;

    const timer = window.setTimeout(() => {
      setPhase("timeline");
    }, TRANSITION_DURATION);

    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "timeline" || shrinking) return;

    if (activeIndex < DOT_COUNT - 1) {
      const timer = window.setTimeout(() => {
        setActiveIndex((index) => index + 1);
      }, DOT_HOLD + MOVE_DURATION);

      return () => window.clearTimeout(timer);
    }

    const finalTimer = window.setTimeout(() => {
      // Dot 4 has been reached. First shrink the line
      // segment-by-segment. The car must NOT blink yet.
      setShrinking(true);

      const shrinkTimer = window.setTimeout(() => {
        // Only after the entire line has disappeared,
        // blink the car at Dot 4.
        setBlinking(true);

        const blinkTimer = window.setTimeout(() => {
          setBlinking(false);
          setPhase("complete");

          if (typeof onTimelineComplete === "function") {
            onTimelineComplete();
          }
        }, BLINK_DURATION);

        return () => window.clearTimeout(blinkTimer);
      }, SHRINK_DURATION);

      return () => window.clearTimeout(shrinkTimer);
    }, DOT_HOLD);

    return () => window.clearTimeout(finalTimer);
  }, [
    phase,
    activeIndex,
    shrinking,
    onTimelineComplete,
  ]);

  if (phase === "complete") {
    return null;
  }

  return (
    <div className="nextcar-timeline pointer-events-none absolute inset-0 z-20 overflow-hidden">
      <AnimatePresence mode="wait">
        {phase === "intro" && (
          <motion.div
            key="intro-car"
            className="
              absolute
              left-1/2
              top-[51%]
              z-50
              -translate-x-1/2
              -translate-y-1/2
            "
            initial={{
              opacity: 0,
              scale: 0.82,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              scale: 0.16,
            }}
            transition={{
              duration: 0.75,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <CarImage />
          </motion.div>
        )}

        {phase === "transition" && (
          <motion.div
            key="timeline-transition"
            className="absolute inset-0"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
          >

            <motion.div
              className="
                absolute
                top-[51%]
                z-50
                -translate-x-1/2
                -translate-y-1/2
              "
              initial={{
                left: "50%",
                scale: 1,
                opacity: 1,
              }}
              animate={{
                left: positions[0],
                scale: 0.16,
                opacity: 1,
              }}
              transition={{
                duration: TRANSITION_DURATION / 1000,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <CarImage />
            </motion.div>

            {/* Upper line */}
            <motion.div
              className="nextcar-timeline-track
                absolute
                left-1/2
                top-[51%]
                w-[82vw]
                max-w-[1127px]
                -translate-x-1/2
              "
              initial={{
                y: "-18vh",
                opacity: 0,
              }}
              animate={{
                y: "-14px",
                opacity: 1,
              }}
              transition={{
                duration: TRANSITION_DURATION / 1000,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <img
                src={timelineLine}
                alt=""
                className="block h-auto w-full"
              />
            </motion.div>

            <motion.div
              className="
                absolute
                left-1/2
                top-[51%]
                w-[82vw]
                max-w-[1127px]
                -translate-x-1/2
              "
              initial={{
                y: "18vh",
                opacity: 0,
              }}
              animate={{
                y: "14px",
                opacity: 1,
              }}
              transition={{
                duration: TRANSITION_DURATION / 1000,
                delay: 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <img
                src={timelineLine}
                alt=""
                className="block h-auto w-full"
              />
            </motion.div>
          </motion.div>
        )}
        {phase === "timeline" && (
          <motion.div
            key="timeline"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            <div
              className="
                absolute
                left-1/2
                top-[51%]
                w-[82vw]
                max-w-[1127px]
                -translate-x-1/2
                -translate-y-[14px]
                max-sm:w-[92vw]
              "
            >

              <motion.div
                className="
                  absolute
                  inset-0
                  z-10
                "
                initial={{
                  opacity: 1,
                  scaleX: 1,
                }}
                animate={{
                  opacity: 1,
                  scaleX: shrinking ? 0.025 : 1,
                }}
                transition={{
                  scaleX: {
                    duration: SHRINK_DURATION / 1000,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  opacity: {
                    duration: 0,
                  },
                }}
                style={{
                  transformOrigin: "100% 50%",
                }}
              >
                <img
                  src={timelineLine}
                  alt=""
                  className="
                    block
                    h-auto
                    w-full
                  "
                />
              </motion.div>

              {positions.map((position, index) => {
                const visible = index <= activeIndex;
                const active = index === activeIndex;
                const isLast = index === DOT_COUNT - 1;

                return (
                  <motion.span
                    key={`dot-${index}`}
                    className="
                      absolute
                      top-[14px]
                      z-30
                      h-[8px]
                      w-[8px]
                      -translate-x-1/2
                      -translate-y-1/2
                      rounded-full
                      bg-[#C40504]
                      shadow-[0_0_10px_rgba(196,5,4,.8)]
                      sm:h-[9px]
                      sm:w-[9px]
                      md:h-[10px]
                      md:w-[10px]
                    "
                    style={{ left: position }}
                    initial={{
                      opacity: 0,
                      scale: 0,
                    }}
                    animate={{
                      opacity:
                        visible && !shrinking ? 1 : 0,
                      scale:
                        !visible
                          ? 0
                          : isLast && blinking
                          ? [1, 1.8, 0.55, 1.8, 1]
                          : active
                          ? 1.2
                          : 1,
                    }}
                    transition={{
                      duration:
                        isLast && blinking
                          ? BLINK_DURATION / 1000
                          : 0.4,
                    }}
                  />
                );
              })}

              <motion.div
                className="nextcar-timeline-car
                  absolute
                  top-[14px]
                  z-40
                  -translate-x-1/2
                  -translate-y-1/2
                "
                initial={{
                  left: positions[0],
                  scale: 0.16,
                  opacity: 1,
                }}
                animate={{
                  left: positions[activeIndex],
                  scale: blinking
                    ? [0.16, 0.30, 0.16, 0.30, 0.16]
                    : 0.16,
                  // Keep the car visible during the line shrink.
                  // It only blinks after the line has completely gone.
                  opacity: 1,
                }}
                transition={{
                  left: {
                    duration: MOVE_DURATION / 1000,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  scale: {
                    duration: blinking
                      ? BLINK_DURATION / 1000
                      : 0.8,
                  },
                  opacity: {
                    duration: 0.2,
                  },
                }}
              >
                <CarImage small />
              </motion.div>
              <AnimatePresence mode="wait">
                {!shrinking &&
                  !blinking &&
                  activeIndex >= 0 &&
                  steps[activeIndex] && (
                    <motion.div
                      key={`card-${activeIndex}`}
                      className="nextcar-timeline-card
                        absolute
                        z-50
                        -translate-x-1/2
                      "
                      style={{
                        left: positions[activeIndex],
                        top: "-72px",
                      }}
                      initial={{
                        opacity: 0,
                        y: 10,
                        scale: 0.88,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        y: -8,
                        scale: 0.9,
                      }}
                      transition={{
                        duration: 0.45,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <div
                        className="
                          min-w-[95px]
                          skew-x-[-10deg]
                          border
                          border-[var(--button-border)]
                          bg-[var(--button-bg)]
                          px-2
                          py-2
                          text-center
                          shadow-[0_0_18px_var(--glow)]
                          backdrop-blur-[3px]
                          sm:min-w-[115px]
                          sm:px-3
                          sm:py-2
                          md:min-w-[130px]
                          md:px-4
                          md:py-3
                          lg:min-w-[145px]
                        "
                      >
                        <div className="skew-x-[10deg]">
                          <div
                            className="
                              text-[7px]
                              font-bold
                              leading-tight
                              text-[var(--foreground)]
                              sm:text-[9px]
                              md:text-[10px]
                            "
                          >
                            {steps[activeIndex].title}
                          </div>

                          <div
                            className="
                              mt-1
                              text-[6px]
                              leading-tight
                              text-[var(--muted-text)]
                              sm:text-[7px]
                              md:text-[8px]
                            "
                          >
                            {steps[activeIndex].subtitle}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const CarImage = ({ small = false }) => (
  <div
    className={
      small
        ? `
          nextcar-timeline-car-image
          h-[140px]
          w-[140px]
          overflow-hidden
          rounded-full
          border
          border-[var(--border-color)]
          shadow-[0_0_30px_var(--glow)]
          xs:h-[150px]
          xs:w-[150px]
          sm:h-[170px]
          sm:w-[170px]
          md:h-[190px]
          md:w-[190px]
          lg:h-[210px]
          lg:w-[210px]
          xl:h-[230px]
          xl:w-[230px]
        `
        : `
          nextcar-timeline-car-image
          h-[140px]
          w-[140px]
          overflow-hidden
          rounded-full
          border
          border-[var(--border-color)]
          shadow-[0_0_40px_var(--glow)]
          xs:h-[155px]
          xs:w-[155px]
          sm:h-[180px]
          sm:w-[180px]
          md:h-[210px]
          md:w-[210px]
          lg:h-[230px]
          lg:w-[230px]
          xl:h-[250px]
          xl:w-[250px]
        `
    }
  >
    <img
      src={redCar}
      alt="Car"
      className="h-full w-full object-cover"
    />
  </div>
);

export default TimelineAnimation;