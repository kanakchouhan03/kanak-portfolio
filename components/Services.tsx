
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";
import Reveal from "@/components/Reveal";

export default function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">

        <div className="mb-10 grid gap-6 md:mb-12 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Services
            </p>

            <h2 className="max-w-xl text-4xl font-semibold tracking-tight md:text-5xl">
              How I can help your business.
            </h2>
          </div>

          <p className="max-w-lg self-end leading-7 text-muted-foreground md:justify-self-end">
            From simple business websites to custom applications and
            AI integrations, I build digital solutions around practical
            business needs.
          </p>
        </div>

        <div className="grid gap-x-12 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal
              key={service.id}
              delay={(index % 2) * 0.1}
            >
              <ServiceCard
                service={service}
                number={String(index + 1).padStart(2, "0")}
              />
          </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
