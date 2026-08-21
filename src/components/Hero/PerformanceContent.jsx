import { AnimatePresence, motion } from "framer-motion";
import { performanceStats } from "./heroData";
import car1 from "../../assets/car1.jpg";

const PerformanceContent = ({
  currentRace,
  circleStep,
  getPositionClass,
}) => {
  const imageReady = circleStep >= 4;

  return (
    <motion.div
      key="performance-screen"
      className="
        nextcar-performance
        absolute
        left-1/2
        top-[145px]
        z-10
        h-[220px]
        w-[92vw]
        max-w-[340px]
        -translate-x-1/2

        xs:top-[150px]
        xs:h-[240px]
        xs:max-w-[380px]

        sm:top-[175px]
        sm:h-[290px]
        sm:max-w-[460px]

        md:top-[266px]
        md:h-[310px]
        md:max-w-[520px]
      "
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
      }}
      transition={{
        duration: 0.4,
      }}
    >
      <motion.div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          z-[3]
          h-[145px]
          w-[145px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          blur-[28px]

          xs:h-[155px]
          xs:w-[155px]

          sm:h-[220px]
          sm:w-[220px]
          sm:blur-[38px]

          md:h-[270px]
          md:w-[270px]
          md:blur-[45px]
        "
        animate={{
          opacity:
            circleStep >= 3
              ? [0.55, 0.85, 0.55]
              : 0,

          scale:
            circleStep >= 3
              ? [0.95, 1.05, 0.95]
              : 0.8,
        }}
        transition={{
          duration: 3,
          repeat:
            circleStep >= 3
              ? Infinity
              : 0,
          ease: "easeInOut",
        }}
        style={{
          backgroundColor: "var(--glow)",
        }}
      />

      <motion.div
        className="
          absolute
          left-1/2
          top-1/2
          z-20
          h-[120px]
          w-[120px]
          -translate-x-1/2
          -translate-y-1/2

          xs:h-[135px]
          xs:w-[135px]

          sm:h-[190px]
          sm:w-[190px]

          md:h-[230px]
          md:w-[230px]
        "
        initial={{
          opacity: 0.35,
          scale: 0.82,
          filter: "blur(10px)",
        }}
        animate={{
          opacity: imageReady ? 1 : 0.45,
          scale: imageReady ? 1 : 0.88,
          filter: imageReady
            ? "blur(0px)"
            : "blur(8px)",
        }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <motion.div
          className="
            relative
            h-full
            w-full
            overflow-hidden
            rounded-full
            border
          "
          animate={{
            boxShadow: [
              "0 0 20px var(--glow)",
              "0 0 45px var(--glow)",
              "0 0 20px var(--glow)",
            ],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            borderColor: "var(--border-color)",
          }}
        >
          <img
            src={car1}
            alt="Performance car"
            className="
              h-full
              w-full
              object-cover
            "
          />
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {circleStep >= 4 &&
          performanceStats.map((stat, index) => (
            <motion.div
              key={`performance-stat-${index}`}
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: 10,
              }}
              transition={{
                duration: 0.4,
                delay: index * 0.07,
              }}
              className={`
                nextcar-performance-stat
                absolute
                z-30
                text-center

                ${getPositionClass(stat.position)}
              `}
            >
              <div
                className="
                  text-[11px]
                  font-semibold
                  leading-none

                  xs:text-[12px]

                  sm:text-[16px]

                  md:text-[20px]
                "
                style={{
                  color: "var(--foreground)",
                }}
              >
                {stat.value}
              </div>

              <div
                className="
                  mt-[4px]
                  text-[7px]
                  leading-none

                  xs:mt-[5px]
                  xs:text-[8px]

                  sm:mt-[6px]
                  sm:text-[9px]

                  md:mt-[7px]
                  md:text-[10px]
                "
                style={{
                  color: "rgba(255,255,255,0.55)",
                }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default PerformanceContent;