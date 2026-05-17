import Image from "next/image";

export function PageHero({
  title,
  kicker,
  image,
}: {
  title: string;
  kicker?: string;
  image: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <Image
        src={image}
        alt={`${title} visual`}
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-[0.45]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/72 to-ruby/30" />
      <div className="section-shell relative grid min-h-[360px] place-items-center py-20 text-center md:min-h-[430px]">
        <div>
          {kicker && (
            <p className="mb-4 text-sm font-black uppercase tracking-[0.24em] text-saffron">
              {kicker}
            </p>
          )}
          <h1 className="mx-auto max-w-4xl text-balance text-4xl font-black leading-tight md:text-6xl">
            {title}
          </h1>
        </div>
      </div>
    </section>
  );
}
