import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import line1 from "../../assets/line2.svg";
import line2 from "../../assets/line1.svg";

import speedIcon from "../../assets/speed.svg";
import message from "../../assets/message.svg";
import timelineexplor from "../../assets/timelineExplor.svg";
import page from "../../assets/page.svg";
import price from "../../assets/money.svg";
import home from "../../assets/home.svg";

const TOOLTIP_TIERS = {
  base: {
    homeLeft: "64px",
    timelineRight: "64px",
    tooltipTop: "calc(35vh + 52px)",
    fontSize: "8px",
    paddingX: "9px",
    paddingY: "4px",
  },

  xs: {
    homeLeft: "70px",
    timelineRight: "70px",
    tooltipTop: "calc(25vh + 58px)",
    fontSize: "9px",
    paddingX: "10px",
    paddingY: "5px",
  },

  sm: {
    homeLeft: "82px",
    timelineRight: "82px",
    tooltipTop: "calc(27vh + 64px)",
    fontSize: "9px",
    paddingX: "12px",
    paddingY: "5px",
  },

  md: {
    homeLeft: "115px",
    timelineRight: "115px",
    tooltipTop: "409px",
    fontSize: "10px",
    paddingX: "16px",
    paddingY: "6px",
  },
};

const getTier = (width) => {
  if (width >= 768) {
    return TOOLTIP_TIERS.md;
  }

  if (width >= 640) {
    return TOOLTIP_TIERS.sm;
  }

  if (width >= 420) {
    return TOOLTIP_TIERS.xs;
  }

  return TOOLTIP_TIERS.base;
};

const SideNavigation = ({
  onHome,
  onExploreTimeline,
  activeTab = null,
}) => {
  const isHomeActive = activeTab === "home";
  const isTimelineActive = activeTab === "timeline";

  const [tooltipTier, setTooltipTier] = useState(() =>
    typeof window !== "undefined"
      ? getTier(window.innerWidth)
      : TOOLTIP_TIERS.md
  );

  useEffect(() => {
    const handleResize = () => {
      setTooltipTier(getTier(window.innerWidth));
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const buttonBase = `
    absolute
    z-10
    flex
    items-center
    justify-center
    rounded-full
    border
    transition-all
    duration-300
  `;

  const iconClass = `
    h-full
    w-full
  `;

  const normalStyle = {
    backgroundColor: "var(--button-bg)",
    borderColor: "var(--button-border)",
  };

  const activeStyle = {
    backgroundColor: "var(--accent)",
    borderColor: "var(--accent)",
  };

  return (
    <>

      <aside
        className="
          nextcar-side-nav
          nextcar-side-nav-left
          absolute
          left-[8px]
          top-[35vh]
          z-[500]

          xs:left-[12px]
          xs:top-[25vh]

          sm:left-[18px]
          sm:top-[27vh]

          md:left-[26px]
          md:top-[324px]

          scale-[0.68]
          origin-left

          xs:scale-[0.76]

          sm:scale-[0.86]

          md:scale-100
        "
      >
        <div
          className="
            relative
            h-[223px]
            w-[76px]
          "
        >
          {/* Left connecting line */}
          <img
            src={line1}
            alt=""
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              left-[-19px]
              top-[-5px]
              z-0
              h-[132px]
              w-[70px]
              object-contain
              opacity-60

              md:left-[-30px]
              md:top-[-7px]
              md:h-[223px]
              md:w-[100px]
            "
          />

          {/* Speed */}
          <motion.button
            type="button"
            aria-label="Speed"
            className={`
              ${buttonBase}

              left-[25px]
              top-[0px]

              h-[61px]
              w-[63px]

              md:left-[30px]
            `}
            style={normalStyle}
            whileHover={{
              scale: 1.08,
            }}
            whileTap={{
              scale: 0.94,
            }}
          >
            <img
              src={speedIcon}
              alt=""
              aria-hidden="true"
              className={iconClass}
            />
          </motion.button>

          {/* Home */}
          <motion.button
            type="button"
            aria-label="Home"
            onClick={onHome}
            className={`
              group
              ${buttonBase}

              left-[12px]
              top-[43px]

              h-[61px]
              w-[63px]

              md:left-[18px]
              md:top-[70px]
            `}
            style={isHomeActive ? activeStyle : normalStyle}
            whileHover={{
              scale: 1.08,
            }}
            whileTap={{
              scale: 0.94,
            }}
          >
            <img
              src={home}
              alt=""
              aria-hidden="true"
              className={iconClass}
            />
          </motion.button>

          {/* Price */}
          <motion.button
            type="button"
            aria-label="Price"
            className={`
              ${buttonBase}

              left-[25px]
              top-[86px]

              h-[61px]
              w-[63px]

              md:left-[30px]
              md:top-[140px]
            `}
            style={normalStyle}
            whileHover={{
              scale: 1.08,
            }}
            whileTap={{
              scale: 0.94,
            }}
          >
            <img
              src={price}
              alt=""
              aria-hidden="true"
              className={iconClass}
            />
          </motion.button>
        </div>
      </aside>


      <aside
        className="
          nextcar-side-nav
          nextcar-side-nav-right
          absolute
          right-[8px]
          top-[35vh]
          z-[500]

          xs:right-[12px]
          xs:top-[25vh]

          sm:right-[18px]
          sm:top-[27vh]

          md:right-[26px]
          md:top-[324px]

          scale-[0.68]
          origin-right

          xs:scale-[0.76]

          sm:scale-[0.86]

          md:scale-100
        "
      >
        <div
          className="
            relative
            h-[223px]
            w-[76px]
          "
        >
          {/* Right connecting line */}
          <img
            src={line2}
            alt=""
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              right-[-19px]
              top-[-6px]
              z-0
              h-[132px]
              w-[70px]
              object-contain
              opacity-60

              md:right-[-30px]
              md:top-[-8px]
              md:h-[223px]
              md:w-[100px]
            "
          />

          {/* Message */}
          <motion.button
            type="button"
            aria-label="Message"
            className={`
              ${buttonBase}

              right-[25px]
              top-[0px]

              h-[61px]
              w-[63px]

              md:right-[30px]
            `}
            style={normalStyle}
            whileHover={{
              scale: 1.08,
            }}
            whileTap={{
              scale: 0.94,
            }}
          >
            <img
              src={message}
              alt=""
              aria-hidden="true"
              className={iconClass}
            />
          </motion.button>

          {/* Explore Timeline */}
          <motion.button
            type="button"
            aria-label="Explore Timeline"
            onClick={onExploreTimeline}
            className={`
              group
              ${buttonBase}

              right-[12px]
              top-[43px]

              h-[61px]
              w-[63px]

              md:right-[18px]
              md:top-[70px]
            `}
            style={
              isTimelineActive
                ? activeStyle
                : normalStyle
            }
            whileHover={{
              scale: 1.08,
            }}
            whileTap={{
              scale: 0.94,
            }}
          >
            <img
              src={timelineexplor}
              alt=""
              aria-hidden="true"
              className={iconClass}
            />
          </motion.button>

          {/* Page */}
          <motion.button
            type="button"
            aria-label="Page"
            className={`
              ${buttonBase}

              right-[25px]
              top-[86px]

              h-[61px]
              w-[63px]

              md:right-[30px]
              md:top-[140px]
            `}
            style={normalStyle}
            whileHover={{
              scale: 1.08,
            }}
            whileTap={{
              scale: 0.94,
            }}
          >
            <img
              src={page}
              alt=""
              aria-hidden="true"
              className={iconClass}
            />
          </motion.button>
        </div>
      </aside>


      <AnimatePresence mode="wait">
        {/* HOME TOOLTIP */}
        {isHomeActive && (
          <motion.div
            key="side-tooltip-home"
            className="
              nextcar-side-tooltip
              pointer-events-none
              absolute
              z-[600]
              whitespace-nowrap
              rounded-[7px]
              border
            "
            initial={{
              opacity: 0,
              x: -6,
            }}
            animate={{
              opacity: 1,
              x: 0,
              left: tooltipTier.homeLeft,
              right: "auto",
              top: tooltipTier.tooltipTop,
            }}
            exit={{
              opacity: 0,
              x: -6,
            }}
            transition={{
              opacity: {
                duration: 0.18,
                ease: "easeOut",
              },
              x: {
                duration: 0.2,
                ease: "easeOut",
              },
            }}
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--accent)",
              color: "var(--foreground)",
              fontSize: tooltipTier.fontSize,
              paddingLeft: tooltipTier.paddingX,
              paddingRight: tooltipTier.paddingX,
              paddingTop: tooltipTier.paddingY,
              paddingBottom: tooltipTier.paddingY,
            }}
          >
            Home
          </motion.div>
        )}

        {/* TIMELINE TOOLTIP */}
        {isTimelineActive && (
          <motion.div
            key="side-tooltip-timeline"
            className="
              nextcar-side-tooltip
              pointer-events-none
              absolute
              z-[600]
              whitespace-nowrap
              rounded-[7px]
              border
            "
            initial={{
              opacity: 0,
              x: 6,
            }}
            animate={{
              opacity: 1,
              x: 0,
              left: "auto",
              right: tooltipTier.timelineRight,
              top: tooltipTier.tooltipTop,
            }}
            exit={{
              opacity: 0,
              x: 6,
            }}
            transition={{
              opacity: {
                duration: 0.18,
                ease: "easeOut",
              },
              x: {
                duration: 0.2,
                ease: "easeOut",
              },
            }}
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--accent)",
              color: "var(--foreground)",
              fontSize: tooltipTier.fontSize,
              paddingLeft: tooltipTier.paddingX,
              paddingRight: tooltipTier.paddingX,
              paddingTop: tooltipTier.paddingY,
              paddingBottom: tooltipTier.paddingY,
            }}
          >
            Explore timeline
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SideNavigation;