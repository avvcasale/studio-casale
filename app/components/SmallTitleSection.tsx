type Props = {
  smallTitleSection: string;
};

function SmallTitleSection({ smallTitleSection }: Props) {
  return (
    <h4 className="font-sans text-[9px] md:text-[10px] uppercase font-bold mb-6 block text-slate-800 tracking-widest">
      {smallTitleSection}
    </h4>
  );
}

export default SmallTitleSection;
