import type { Service } from "@/data/services";
import { ArrowUpRight } from "lucide-react";

type ServiceCardProps = {
  service: Service;
  number: string;
};

export default function ServiceCard({
  service,
  number,
}: ServiceCardProps) {
  return (
    <article className="group border-t border-border py-8">
      <div className="flex gap-6">
        <span className="mt-1 font-mono text-xs text-muted-foreground">
          {number}
        </span>

        <div className="flex-1">
          <div className="flex items-start justify-between gap-6">
            <h3 className="text-xl font-medium tracking-tight md:text-2xl">
              {service.title}
            </h3>

            <ArrowUpRight className="size-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>

          <p className="mt-3 max-w-xl leading-7 text-muted-foreground">
            {service.description}
          </p>
        </div>
      </div>
    </article>
  );
}