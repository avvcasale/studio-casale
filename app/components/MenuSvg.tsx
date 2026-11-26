const MenuSvg = ({ openNavigation }: { openNavigation: boolean }) => {
  return (
    <div
      aria-hidden="true"
      className={`relative h-6 w-6 transition-colors duration-300 ${
        openNavigation ? "text-neutral-950 sm:text-white" : "text-white"
      }`}
    >
      <span
        className={`absolute left-1/2 h-px -translate-x-1/2 bg-current transition-all duration-300 ease-out ${
          openNavigation
            ? "top-1/2 w-5 -translate-y-1/2 rotate-45"
            : "top-[7px] w-5"
        }`}
      />
      <span
        className={`absolute left-1/2 h-px -translate-x-1/2 bg-current transition-all duration-300 ease-out ${
          openNavigation
            ? "top-1/2 w-5 -translate-y-1/2 -rotate-45"
            : "top-[15px] w-3"
        }`}
      />
    </div>
  );
};

export default MenuSvg;
