import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import redCar from "../../assets/red_car.jpg";
import vehicleDeliveryTruck from "../../assets/vehicle-delivery-truck.svg";

const DeliveryAnimation = ({
  start = false,
  onComplete,
  onHome,
}) => {
  const [deliveryStage, setDeliveryStage] = useState(0);

  useEffect(() => {
    if (!start) {
      setDeliveryStage(0);
      return;
    }

    setDeliveryStage(1);

    const enterTimer = window.setTimeout(() => {
      setDeliveryStage(2);
    }, 1800);

    const stayTimer = window.setTimeout(() => {
      setDeliveryStage(3);
    }, 5800);

    const truckTimer = window.setTimeout(() => {
      setDeliveryStage(4);
    }, 7300);

    const completeTimer = window.setTimeout(() => {
      setDeliveryStage(5);

      if (onComplete) {
        onComplete();
      }
    }, 9100);

    return () => {
      window.clearTimeout(enterTimer);
      window.clearTimeout(stayTimer);
      window.clearTimeout(truckTimer);
      window.clearTimeout(completeTimer);
    };
  }, [start, onComplete]);

  const handleHome = () => {
    setDeliveryStage(0);

    if (onHome) {
      onHome();
    }
  };

  if (!start) {
    return null;
  }

  return (
    <div
      className="
        nextcar-delivery
        pointer-events-none
        absolute
        inset-0
        z-[35]
        overflow-hidden
      "
    >
      <AnimatePresence mode="wait">
        {(deliveryStage === 1 || deliveryStage === 2) && (
          <motion.div
            key="delivery-vehicles"
            className="absolute inset-0"
          >
            <motion.div
              className="
                absolute
                top-1/2
                z-30
                h-[50px]
                w-[50px]
                -translate-y-1/2
                overflow-hidden
                rounded-full
                border
                border-[var(--border-color)]
                shadow-[0_0_25px_var(--glow)]

                xs:h-[55px]
                xs:w-[55px]

                sm:h-[65px]
                sm:w-[65px]

                md:h-[75px]
                md:w-[75px]
              "
              initial={{
                left: "105%",
              }}
              animate={{
                left: "18%",
              }}
              transition={{
                duration: 1.8,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <img
                src={redCar}
                alt=""
                className="h-full w-full object-cover"
              />
            </motion.div>

            <motion.img
              src={vehicleDeliveryTruck}
              alt="Vehicle Delivery"
              className="
                absolute
                left-1/2
                top-1/2
                z-20
                w-[82vw]
                max-w-[760px]
                -translate-x-1/2
                -translate-y-1/2
                object-contain

                sm:w-[72vw]

                md:w-[62vw]

                lg:w-[55vw]

                xl:w-[52vw]
              "
              initial={{
                x: "100vw",
                opacity: 0,
              }}
              animate={{
                x: 0,
                opacity: 1,
              }}
              transition={{
                duration: 1.8,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </motion.div>
        )}

        {deliveryStage === 3 && (
          <motion.div
            key="car-exit"
            className="absolute inset-0"
          >
            <motion.div
              className="
                absolute
                top-1/2
                z-30
                h-[50px]
                w-[50px]
                -translate-y-1/2
                overflow-hidden
                rounded-full
                border
                border-[var(--border-color)]

                xs:h-[55px]
                xs:w-[55px]

                sm:h-[65px]
                sm:w-[65px]

                md:h-[75px]
                md:w-[75px]
              "
              initial={{
                left: "18%",
                opacity: 1,
              }}
              animate={{
                left: "-20%",
                opacity: 0,
              }}
              transition={{
                duration: 1.5,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <img
                src={redCar}
                alt=""
                className="h-full w-full object-cover"
              />
            </motion.div>

            <motion.img
              src={vehicleDeliveryTruck}
              alt="Vehicle Delivery"
              className="
                absolute
                left-1/2
                top-1/2
                z-20
                w-[82vw]
                max-w-[760px]
                -translate-x-1/2
                -translate-y-1/2
                object-contain

                sm:w-[72vw]

                md:w-[62vw]

                lg:w-[55vw]

                xl:w-[52vw]
              "
              initial={{
                opacity: 1,
              }}
              animate={{
                opacity: 1,
              }}
            />
          </motion.div>
        )}

        {deliveryStage === 4 && (
          <motion.img
            key="truck-exit"
            src={vehicleDeliveryTruck}
            alt="Vehicle Delivery"
            className="
              absolute
              top-1/2
              z-20
              w-[82vw]
              max-w-[760px]
              -translate-y-1/2
              object-contain

              sm:w-[72vw]

              md:w-[62vw]

              lg:w-[55vw]

              xl:w-[52vw]
            "
            initial={{
              left: "50%",
              x: "-50%",
              opacity: 1,
            }}
            animate={{
              left: "120%",
              x: "-50%",
              opacity: 1,
            }}
            transition={{
              duration: 1.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        )}

        {deliveryStage === 5 && (
          <motion.div
            key="thank-you"
            className="
              pointer-events-none
              absolute
              left-1/2
              top-1/2
              z-50
              flex
              -translate-x-1/2
              -translate-y-1/2
              flex-col
              items-center
              text-center
            "
            initial={{
              opacity: 0,
              y: 20,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <h2
              className="
                whitespace-nowrap
                font-['Shrikhand']
                text-[28px]
                italic
                uppercase
                text-[var(--foreground)]

                xs:text-[32px]

                sm:text-[40px]

                md:text-[50px]

                lg:text-[58px]
              "
            >
              THANK YOU
            </h2>

            <motion.button
              type="button"
              onClick={handleHome}
              className="
                pointer-events-auto
                mt-5
                cursor-pointer
                rounded-full
                bg-[var(--button-bg)]
                px-6
                py-2
                text-[11px]
                text-[var(--foreground)]
                backdrop-blur-md

                sm:mt-6
                sm:px-7
                sm:py-2.5
                sm:text-[12px]

                md:px-8
                md:py-3
                md:text-[13px]
              "
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.15,
                duration: 0.45,
              }}
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
            >
              Home
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DeliveryAnimation;