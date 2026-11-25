type PageTitleProps = {
  title: string;
  className?: string;
};

const PageTitleSection = ({ title, className = "" }: PageTitleProps) => {
  return (
    <h2
      className={`text-3xl md:text-4xl font-serif tracking-tighter leading-[1.1] text-neutral-900 mb-8
        ${className}
      `}
    >
      {title}
    </h2>
  );
};

export default PageTitleSection;
