const MenuSvg = ({ openNavigation }: { openNavigation: boolean }) => {
  return (
    <div className="relative w-8 h-8 flex flex-col justify-center items-center">
      <span
        className={`block w-8 h-0.5 bg-white transition-all duration-300 ${
          openNavigation ? "rotate-45 translate-y-0.5" : "-translate-y-1.5"
        }`}
      />
      <span
        className={`block w-8 h-0.5 bg-white transition-all duration-300 ${
          openNavigation ? "opacity-0" : "opacity-100"
        }`}
      />
      <span
        className={`block w-8 h-0.5 bg-white transition-all duration-300 ${
          openNavigation ? "-rotate-45 -translate-y-0.5" : "translate-y-1.5"
        }`}
      />
    </div>
  );
};

export default MenuSvg;
