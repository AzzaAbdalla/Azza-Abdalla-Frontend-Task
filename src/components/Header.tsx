import { useDispatch, useSelector } from "react-redux";
import { selectThemeMode, setThemeMode } from "../shared/slices/orderSlice";
import { MODE } from "../shared/utils/interfaces";
import logoImg from "../shared/images/rabbit-logo.webp";
import darkLogoImg from "../shared/images/rabbit-logo-dark.png";
import logotitle from "../shared/images/rabbit-tile.png";
import darkLogotitle from "../shared/images/rabbit-title-dark.png";
import sunIcon from "../shared/images/sun-icon.svg";
import moonIcon from "../shared/images/moon-icon.svg";

const Header = () => {
  const dispatch = useDispatch();
  const themeMode = useSelector(selectThemeMode);
  const isLight = themeMode === MODE.LIGHT;

  const toggleMode = () => {
    dispatch(setThemeMode(isLight ? MODE.DARK : MODE.LIGHT));
  };

  return (
    <header
      className={`border-b px-4 py-5 sm:px-6 lg:px-10 ${isLight ? "border-secondary/20" : "border-primary/20"}`}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-between">
          <div className="flex shrink-0 flex-wrap items-center justify-center gap-2 sm:gap-3 ">
            <img
              src={isLight ? darkLogoImg : logoImg}
              alt="Rabbit logo"
              className="h-8 w-auto rounded-full sm:h-9"
              width={36}
              height={36}
            />
            <img
              src={isLight ? darkLogotitle : logotitle}
              alt="Rabbit logo title"
              className="h-7 w-auto sm:h-8"
            />
          </div>
          <button
            type="button"
            onClick={toggleMode}
            aria-pressed={!isLight}
            aria-label={
              isLight ? "Switch to dark mode" : "Switch to light mode"
            }
            className={`sm:hidden inline-flex items-center justify-center gap-2 self-center rounded-full border-2 px-4 py-2.5 text-sm sm:text-xs lg:text-sm font-semibold tracking-wide sm:self-auto
                ${isLight ? "border-secondary/50 bg-secondary/10 hover:bg-secondary/20" : "border-primary/35 bg-primary/10 hover:bg-primary/20"}
              `}
          >
            <img
              src={isLight ? moonIcon : sunIcon}
              alt=""
              className="h-4 w-4"
              aria-hidden
            />
            <span>{isLight ? MODE.DARK : MODE.LIGHT}</span>
          </button>
        </div>
        <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6 lg:gap-8">
          <p className="block max-w-md text-center text-sm font-medium leading-snug opacity-90 sm:text-left sm:text-base">
            Groceries and more delivered on time, every time!
          </p>
          <button
            type="button"
            onClick={toggleMode}
            aria-pressed={!isLight}
            aria-label={
              isLight ? "Switch to dark mode" : "Switch to light mode"
            }
            className={`hidden sm:inline-flex items-center justify-center gap-2 self-center rounded-full border-2 px-4 py-2.5 text-sm sm:text-xs lg:text-sm font-semibold tracking-wide sm:self-auto ${
              isLight
                ? "border-secondary/50 bg-secondary/10 hover:bg-secondary/20"
                : "border-primary/35 bg-primary/10 hover:bg-primary/20"
            }`}
          >
            <img
              src={isLight ? moonIcon : sunIcon}
              alt=""
              className="h-4 w-4"
              aria-hidden
            />
            <span>{isLight ? MODE.DARK : MODE.LIGHT}</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
