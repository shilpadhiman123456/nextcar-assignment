import logoDark from "../../assets/logo-transparent.png";
import logoLight from "../../assets/logo-light.png";
import sunIcon from "../../assets/sun.svg";
import moonIcon from "../../assets/moon.svg";

const Header = ({ isDark, setIsDark }) => {
  return (
    <header
      className="nextcar-header
        flex
        h-[78px]
        w-full
        items-center
        justify-between
        px-[27px]
        transition-colors
        duration-300

        max-sm:h-[64px]
        max-sm:px-[16px]
      "
    >
      <div className="shrink-0">
        <img
          src={isDark ? logoDark : logoLight}
          alt="NextCar"
          className="
            h-[59px]
            w-[130px]
            object-contain

            max-sm:h-[45px]
            max-sm:w-[100px]
          "
        />
      </div>

      <button
        type="button"
        onClick={() => setIsDark((prev) => !prev)}
        aria-label={
          isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
        }
        className="
          flex
          h-[46px]
          w-[98px]
          shrink-0
          items-center
          justify-center
          gap-[18px]
          rounded-[70px]
          transition-all
          duration-300

          max-sm:h-[38px]
          max-sm:w-[78px]
          max-sm:gap-[12px]
        "
        style={{
          backgroundColor: "var(--button-bg)",
          border: "1px solid var(--button-border)",
        }}
      >
        <img
          src={sunIcon}
          alt=""
          className={`transition-opacity duration-300 ${
            isDark ? "opacity-40" : "opacity-100"
          }`}
        />

        <img
          src={moonIcon}
          alt=""
          className={`transition-opacity duration-300 ${
            isDark ? "opacity-100" : "opacity-40"
          }`}
        />
      </button>
    </header>
  );
};

export default Header;