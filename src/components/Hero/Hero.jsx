import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

import Header from "../Header/Header";

import downloadIcon from "../../assets/download.svg";
import settingIcon from "../../assets/setting.svg";
import tickIcon from "../../assets/tick.svg";
import backIcon from "../../assets/Back.svg";
import starsImage from "../../assets/stars.png";
import carback from "../../assets/car-back.svg";

import CircleLayer from "./CircleLayer";
import PerformanceContent from "./PerformanceContent";
import TimelineAnimation from "./TimelineAnimation";
import DeliveryAnimation from "./DeliveryAnimation";

const Hero = ({
  currentRace,
  activeTab,
  onBack,
  isDark,
  setIsDark,
}) => {
  const isHomeActive = activeTab === "home";
  const isTimelineActive = activeTab === "timeline";

  const [circleStep, setCircleStep] = useState(0);
  const [startDelivery, setStartDelivery] = useState(false);

  // =========================================================
  // HOME CIRCLE ANIMATION
  // =========================================================

  useEffect(() => {
    if (!isHomeActive) {
      setCircleStep(0);
      return;
    }

    setCircleStep(1);

    const circle2Timer = setTimeout(
      () => setCircleStep(2),
      350
    );

    const circle3Timer = setTimeout(
      () => setCircleStep(3),
      700
    );

    const contentTimer = setTimeout(
      () => setCircleStep(4),
      1050
    );

    return () => {
      clearTimeout(circle2Timer);
      clearTimeout(circle3Timer);
      clearTimeout(contentTimer);
    };
  }, [isHomeActive]);

  // =========================================================
  // DELIVERY RESET
  //
  // Delivery is ONLY allowed while Timeline is active.
  // As soon as the user leaves Timeline, reset it.
  // =========================================================

  useEffect(() => {
    if (!isTimelineActive) {
      setStartDelivery(false);
    }
  }, [isTimelineActive]);

  // =========================================================
  // BACK
  // =========================================================

  const handleBack = () => {
    // Immediately stop delivery animation.
    setStartDelivery(false);

    // Reset circle animation.
    setCircleStep(0);

    if (onBack) {
      onBack();
    }
  };

  // =========================================================
  // PERFORMANCE POSITIONS
  // =========================================================

  const getPositionClass = (position) => {
    switch (position) {
      case "left-top":
        return `
          left-[6%]
          top-[12%]

          sm:left-[8%]
          sm:top-[10%]

          md:left-[8%]
          md:top-[10%]
        `;

      case "right-top":
        return `
          right-[6%]
          top-[12%]

          sm:right-[8%]
          sm:top-[10%]

          md:right-[8%]
          md:top-[10%]
        `;

      case "left-middle":
        return `
          left-[2%]
          top-[37%]

          sm:left-[2%]
          sm:top-[36%]

          md:left-[2%]
          md:top-[36%]
        `;

      case "right-middle":
        return `
          right-[2%]
          top-[37%]

          sm:right-[2%]
          sm:top-[36%]

          md:right-[2%]
          md:top-[36%]
        `;

      case "left-bottom":
        return `
          left-[6%]
          top-[64%]

          sm:left-[8%]
          sm:top-[62%]

          md:left-[8%]
          md:top-[62%]
        `;

      case "right-bottom":
        return `
          right-[6%]
          top-[64%]

          sm:right-[8%]
          sm:top-[62%]

          md:right-[8%]
          md:top-[62%]
        `;

      default:
        return "";
    }
  };

  return (
    <section
      className="
        relative
        h-[100dvh]
        min-h-[100svh]
        w-full
        overflow-hidden
        text-[var(--foreground)]
      "
      style={{
        background: "var(--hero-background)",
        transition:
          "background 300ms ease, color 300ms ease",
      }}
    >
      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="relative">
        <Header
          isDark={isDark}
          setIsDark={setIsDark}
        />
      </div>

      {/* =====================================================
          STARS
      ===================================================== */}

      <img
        src={starsImage}
        alt=""
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-1/2
          inset-0
          z-[1]
          h-[80px]
          w-[90vw]
          max-w-[560px]
          -translate-x-1/2
          object-cover
          opacity-[var(--star-opacity)]

          xs:h-[100px]

          sm:h-[130px]

          md:h-[156px]
          md:w-[560px]
        "
      />

      {/* =====================================================
          TOP LIGHT / CAR BACKGROUND
      ===================================================== */}

      {!isTimelineActive && (
        <motion.div
          className="
            pointer-events-none
            absolute
            left-1/2
            top-0
            z-[5]
            h-[55vh]
            w-[50px]
            -translate-x-1/2
            blur-[22px]

            xs:w-[60px]

            sm:h-[60vh]
            sm:w-[90px]

            md:h-[680px]
            md:w-[120px]
            md:blur-[26px]
          "
          animate={{
            opacity: isHomeActive
              ? 0.95
              : 0.82,

            scaleX: isHomeActive
              ? 1.05
              : 1,
          }}
          transition={{
            duration: 1.2,
            ease: "easeInOut",
          }}
          style={{
            background: "var(--hero-light)",
          }}
        >
          <img
            src={carback}
            className="
              h-auto
              w-[110px]
              max-w-none

              sm:w-[150px]

              md:h-[688px]
              md:w-[189px]
            "
            alt=""
          />
        </motion.div>
      )}

      {/* =====================================================
          SECOND TOP LIGHT
      ===================================================== */}

      {!isTimelineActive && (
        <motion.div
          className="
            pointer-events-none
            absolute
            left-1/2
            top-0
            z-[4]
            h-[55vh]
            w-[180px]
            -translate-x-1/2
            blur-[65px]

            xs:w-[200px]

            sm:h-[60vh]
            sm:w-[280px]
            sm:blur-[85px]

            md:h-[680px]
            md:w-[320px]
            md:blur-[100px]
          "
          animate={{
            opacity: isHomeActive
              ? 0.45
              : 0.35,
          }}
          transition={{
            duration: 1.4,
            ease: "easeInOut",
          }}
          style={{
            background:
              "var(--hero-light-soft)",
          }}
        />
      )}

      {/* =====================================================
          BACK BUTTON
      ===================================================== */}

      <motion.button
        type="button"
        onClick={handleBack}
        aria-label="Back"
        className="
          absolute
          left-[10px]
          top-[82px]
          z-[80]
          flex
          h-[34px]
          w-[34px]
          items-center
          justify-center
          rounded-full

          xs:left-[12px]
          xs:top-[88px]

          sm:left-[20px]
          sm:top-[128px]
          sm:h-[38px]
          sm:w-[38px]

          md:left-[26px]
          md:top-auto
          md:h-[40px]
          md:w-[40px]
        "
        whileHover={{
          scale: 1.08,
        }}
        whileTap={{
          scale: 0.94,
        }}
      >
        <img
          src={backIcon}
          alt="Back"
          className="
            h-full
            w-full
          "
        />
      </motion.button>

      {/* =====================================================
          RIGHT TOP BUTTONS
      ===================================================== */}

      <div
        className="
          absolute
          right-[10px]
          top-[90px]
          z-[80]
          flex
          gap-[5px]

          xs:right-[12px]
          xs:top-[98px]

          sm:right-[20px]
          sm:top-[128px]
          sm:gap-[8px]

          md:right-[26px]
          md:top-auto
        "
      >
        {/* DOWNLOAD */}

        <motion.button
          type="button"
          aria-label="Download"
          className="
            flex
            h-[34px]
            w-[34px]
            items-center
            justify-center
            rounded-full

            sm:h-[38px]
            sm:w-[38px]

            md:h-[40px]
            md:w-[40px]
          "
          whileHover={{
            scale: 1.08,
          }}
          whileTap={{
            scale: 0.94,
          }}
          style={{
            border:
              "1px solid var(--button-border)",
            backgroundColor:
              "var(--button-bg)",
          }}
        >
          <img
            src={downloadIcon}
            alt=""
            className="
              h-full
              w-full
            "
          />
        </motion.button>

        {/* SETTINGS */}

        <motion.button
          type="button"
          aria-label="Settings"
          className="
            flex
            h-[34px]
            w-[34px]
            items-center
            justify-center
            rounded-full

            sm:h-[38px]
            sm:w-[38px]

            md:h-[40px]
            md:w-[40px]
          "
          whileHover={{
            scale: 1.08,
          }}
          whileTap={{
            scale: 0.94,
          }}
          style={{
            border:
              "1px solid var(--button-border)",
            backgroundColor:
              "var(--button-bg)",
          }}
        >
          <img
            src={settingIcon}
            alt=""
            className="
              h-full
              w-full
            "
          />
        </motion.button>

        {/* CONFIRM */}

        <motion.button
          type="button"
          aria-label="Confirm"
          className="
            flex
            h-[34px]
            w-[34px]
            items-center
            justify-center
            rounded-full

            sm:h-[38px]
            sm:w-[38px]

            md:h-[40px]
            md:w-[40px]
          "
          whileHover={{
            scale: 1.08,
          }}
          whileTap={{
            scale: 0.94,
          }}
          style={{
            backgroundColor:
              "var(--accent)",
          }}
        >
          <img
            src={tickIcon}
            alt=""
            className="
              h-full
              w-full
            "
          />
        </motion.button>
      </div>

      {/* =====================================================
          MAIN CENTER GLOW
      ===================================================== */}

      {!isTimelineActive && (
        <motion.div
          className="
            pointer-events-none
            absolute
            left-1/2
            top-[125px]
            z-0
            h-[260px]
            w-[260px]
            -translate-x-1/2
            rounded-full
            blur-[60px]

            xs:top-[140px]
            xs:h-[300px]
            xs:w-[300px]

            sm:h-[400px]
            sm:w-[400px]
            sm:blur-[85px]

            md:top-[150px]
            md:h-[520px]
            md:w-[520px]
            md:blur-[100px]
          "
          animate={{
            opacity: isHomeActive
              ? 1
              : 0.75,

            scale: isHomeActive
              ? 1.05
              : 1,
          }}
          style={{
            background:
              "var(--hero-glow)",
          }}
          transition={{
            duration: 1.4,
            ease: "easeInOut",
          }}
        />
      )}

      {/* =====================================================
          HERO TITLE
      ===================================================== */}

      <div
        className="
          absolute
          left-1/2
          top-[80px]
          z-[60]
          w-[94vw]
          max-w-[845px]
          -translate-x-1/2
          text-center

          xs:top-[88px]
          max-[360px]:top-[82px]

          sm:top-[95px]

          md:top-[105px]
        "
      >
        <h1
          className="
            m-0
            font-['Shrikhand']
            text-[23px]
            font-normal
            italic
            uppercase
            leading-[1.15]
            tracking-[0.01em]

            xs:text-[27px]

            max-[360px]:text-[21px]

            sm:whitespace-nowrap
            sm:text-[38px]

            md:text-[44px]

            lg:text-[52px]

            xl:text-[60px]
            xl:leading-[39px]
          "
          style={{
            color: "var(--foreground)",
          }}
        >
          ENGINEERED FOR{" "}
          <span
            style={{
              color: "var(--accent)",
            }}
          >
            PASSION
          </span>
        </h1>

        <p
          className="
            mx-auto
            mt-[8px]
            w-full
            max-w-[275px]
            font-['SF_Pro']
            text-[11px]
            font-[590]
            leading-[1.5]
            tracking-[0.01em]

            xs:text-[12px]

            sm:mt-[16px]
            sm:text-[15px]

            md:mt-[20px]
            md:h-[39px]
            md:text-[18px]
            md:leading-[39px]
          "
          style={{
            color: "var(--muted-text)",
          }}
        >
          Precision. Power. Performance
        </p>

        <motion.div
          className="
            mx-auto
            mt-[7px]
            h-[3px]
            rounded-full
          "
          initial={{
            width: 0,
            opacity: 0,
          }}
          animate={{
            width: 22,
            opacity: 1,
          }}
          transition={{
            duration: 0.5,
            ease: "easeOut",
          }}
          style={{
            backgroundColor:
              "var(--accent)",
          }}
        />
      </div>

      {/* =====================================================
          IDLE CAR
      ===================================================== */}

      <AnimatePresence>
        {!isHomeActive &&
          !isTimelineActive && (
            <motion.div
              key="idle-car"
              className="
                absolute
                left-1/2
                top-[270px]
                z-10
                -translate-x-1/2

                xs:top-[275px]

                sm:top-[175px]

                md:top-[293px]
              "
              initial={{
                opacity: 0,
                scale: 0.82,
                y: 25,
                filter: "blur(8px)",
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
                y: -10,
                filter: "blur(6px)",
              }}
              transition={{
                duration: 0.65,
                ease: [
                  0.22,
                  1,
                  0.36,
                  1,
                ],
              }}
            >
              <motion.div
                className="
                  relative
                  h-[190px]
                  w-[190px]
                  overflow-hidden
                  rounded-full
                  border

                  xs:h-[205px]
                  xs:w-[205px]

                  max-[360px]:h-[165px]
                  max-[360px]:w-[165px]

                  sm:h-[220px]
                  sm:w-[220px]

                  md:h-[230px]
                  md:w-[230px]
                "
                style={{
                  borderColor:
                    "var(--border-color)",
                }}
              >
                <img
                  src={currentRace?.car}
                  alt="Performance car"
                  className="
                    h-full
                    w-full
                    object-cover
                  "
                />
              </motion.div>
            </motion.div>
          )}
      </AnimatePresence>

      {/* =====================================================
          CIRCLE LAYER
      ===================================================== */}

      <AnimatePresence>
        {(isHomeActive ||
          isTimelineActive) && (
          <div
            key="circle-layer-wrapper"
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-0
              z-[2]
              overflow-hidden
            "
          >
            <AnimatePresence>
              <CircleLayer
                circleStep={circleStep}
                isTimelineActive={
                  isTimelineActive
                }
              />
            </AnimatePresence>
          </div>
        )}

        {/* ===================================================
            PERFORMANCE CONTENT
        =================================================== */}

        {isHomeActive && (
          <PerformanceContent
            key="performance-content"
            currentRace={currentRace}
            circleStep={circleStep}
            getPositionClass={
              getPositionClass
            }
          />
        )}

        {/* ===================================================
            TIMELINE

            Timeline is the ONLY thing that can start
            the delivery animation.
        =================================================== */}

        {isTimelineActive && (
          <TimelineAnimation
            key="timeline-animation"
            onTimelineComplete={() => {
              /*
               * IMPORTANT:
               * Do not start delivery if the user has
               * already left the Timeline screen.
               */
              if (!isTimelineActive) {
                return;
              }

              setStartDelivery(true);
            }}
          />
        )}

        {/* ===================================================
            DELIVERY

            Delivery can ONLY render when:
              1. Timeline is active
              2. Timeline has completed
              3. startDelivery === true
        =================================================== */}

        {isTimelineActive &&
          startDelivery && (
            <DeliveryAnimation
              key="delivery-animation"
              start={true}
              isDark={isDark}
            />
          )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;