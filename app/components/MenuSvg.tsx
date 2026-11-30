const MenuSvg = ({ openNavigation }: { openNavigation: boolean }) => {
  return (
    <div
      aria-hidden="true"
      className={`relative h-6 w-6 transition-colors duration-200 ease-out motion-reduce:transition-none ${
        openNavigation ? "text-[#121010]" : "text-white"
      }`}
    >
      <span
        className={`absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 bg-current transition-transform duration-200 ease-out motion-reduce:transition-none ${
          openNavigation
            ? "-translate-y-[0.5px] rotate-45"
            : "-translate-y-[4.5px]"
        }`}
      />
      <span
        className={`absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 bg-current transition-transform duration-200 ease-out motion-reduce:transition-none ${
          openNavigation
            ? "-translate-y-[0.5px] -rotate-45"
            : "translate-y-[4.5px] scale-x-[0.6]"
        }`}
      />
    </div>
  );
};

export default MenuSvg;
