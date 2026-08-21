import { AnimatePresence, motion } from "framer-motion";

import circleOne from "../../assets/circle1.svg";
import circleTwo from "../../assets/circle2.svg";
import circleThree from "../../assets/circle3.svg";
import circleFour from "../../assets/circle4.svg";

const CircleLayer = ({ circleStep, isTimelineActive }) => {
  return (
    <>
      {(circleStep >= 1 || isTimelineActive) && (
        <motion.img
          key="circle-one"
          src={circleOne}
          alt=""
          className="nextcar-circle nextcar-circle-1
            absolute
            left-1/2
            h-[43.36vw]
            w-[43.47vw]
            max-h-[821px]
            max-w-[823px]
            min-h-[220px]
            min-w-[222px]
            max-[360px]:min-h-[190px]
            max-[360px]:min-w-[192px]
            -translate-x-1/2
            -translate-y-1/2
            object-contain
            sm:min-h-[400px]
            sm:min-w-[402px]
            md:min-h-[520px]
            md:min-w-[522px]
          "
          style={{ top: isTimelineActive ? "55%" : "55vh" }}
          initial={{ opacity: 1, scale: 0.72 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        />
      )}

      {(circleStep >= 2 || isTimelineActive) && (
        <motion.img
          key="circle-two"
          src={circleTwo}
          alt=""
          className="nextcar-circle nextcar-circle-2
            absolute
            left-1/2
            h-[60.91vw]
            w-[71.21vw]
            max-h-[1153px]
            max-w-[1348px]
            min-h-[300px]
            min-w-[340px]
            max-[360px]:min-h-[270px]
            max-[360px]:min-w-[300px]
            -translate-x-1/2
            -translate-y-1/2
            object-contain
            sm:min-h-[560px]
            sm:min-w-[650px]
            md:min-h-[730px]
            md:min-w-[850px]
          "
          style={{ top: isTimelineActive ? "55%" : "55vh" }}
          initial={{ opacity: 1, scale: 0.72 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        />
      )}

      {(circleStep >= 3 || isTimelineActive) && (
        <motion.img
          key="circle-three"
          src={circleThree}
          alt=""
          className="nextcar-circle nextcar-circle-3
            absolute
            left-1/2
            h-[74.11vw]
            w-[95.24vw]
            max-h-[1403px]
            max-w-[1803px]
            min-h-[360px]
            min-w-[460px]
            max-[360px]:min-h-[320px]
            max-[360px]:min-w-[400px]
            -translate-x-1/2
            -translate-y-1/2
            object-contain
            sm:min-h-[650px]
            sm:min-w-[850px]
            md:min-h-[850px]
            md:min-w-[1100px]
          "
          style={{ top: isTimelineActive ? "55%" : "55vh" }}
          initial={{ opacity: 1, scale: 0.72 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        />
      )}

      {false && <img src={circleFour} alt="" />}
    </>
  );
};

export default CircleLayer;
