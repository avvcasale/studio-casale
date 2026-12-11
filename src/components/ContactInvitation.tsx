import Image from "@/components/Image";
import ArrowLink from "./ArrowLink";

export const ContactInvitation = () => {
  return (
    <section className="bg-[#fcfcfc] py-16 md:py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12  md:gap-24 items-center">
          {/* Image Column - Smaller (5/12) */}
          <div className="md:col-span-5 relative aspect-square overflow-hidden bg-neutral-100 max-w-md mx-auto md:mx-0 w-full mb-10 md:mb-0">
            <Image
              src="/images/tribunale2.jpg"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out"
              alt="Studio Legale"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>

          {/* Text Content Column - Larger (7/12) */}
          <div className="md:col-span-7">
            <span className="text-black tracking-[0.2em] uppercase text-xs font-bold block mb-6">
              Contatti
            </span>
            <h2 className="text-[1.30rem] md:text-4xl font-serif tracking-tight leading-tight mb-8">
              Richiedi una Consulenza Legale <br />
              <span className="text-neutral-500 font-light italic">
                qualificata e personalizzata
              </span>
            </h2>

            <div className="space-y-6">
              <p className="text-neutral-800 text-lg leading-relaxed font-light max-w-xl text-justify hyphens-none">
                Compila il modulo per fissare un appuntamento in studio o in
                videochiamata. Analizziamo insieme la vostra posizione e
                definiamo il percorso legale più efficace, garantendo un
                approccio sartoriale e la massima riservatezza.
              </p>

              <div className="pt-8">
                <ArrowLink linkName="Invia una richiesta" linkUrl="/contatti" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInvitation;
