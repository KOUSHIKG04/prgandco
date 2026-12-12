import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/kgcraft-button-variants";
import { cn } from "@/components/ui/kgcraft-utils";

/**
 * Contact band above the footer, on the home page only.
 * Wording is factual (where to reach the office), not a sales call to action.
 */
export function ContactBand() {
  return (
    <section
      aria-labelledby="contact-band"
      className="container-page pt-8 pb-16 md:pb-20"
    >
      <div className="relative isolate overflow-hidden rounded-card bg-slate px-7 py-12 text-white sm:px-12 md:py-16">
        <h2
          id="contact-band"
          className="max-w-xl text-h3 leading-tight font-medium tracking-[-0.02em] text-white sm:text-h2"
        >
          Contact the office.
          <span className="block text-teal-soft">
            Enquiries by email or phone.
          </span>
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "gap-2.5 px-5",
            )}
          >
            Contact
            <ChevronRight aria-hidden size={15} strokeWidth={1.75} />
          </Link>
          <Link
            href="/about"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "bg-white/10 px-5 text-white ring-white/20 hover:bg-white/20 hover:text-white",
            )}
          >
            About the firm
          </Link>
        </div>
      </div>
    </section>
  );
}
