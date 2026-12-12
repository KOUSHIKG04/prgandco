import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/kgcraft-button-variants";
import { cn } from "@/components/ui/kgcraft-utils";
import { SceneShapes, sceneBackground } from "@/components/scenes/Scene";
import { ClientFileScene } from "@/components/scenes/objects";

/**
 * Contact band above the footer, on the home page only.
 * Wording is factual (where to reach the office), not a sales call to action.
 * Light mist scene with the client-file illustration on the right
 * (from the owner's reference designs, 12 Dec 2026).
 */
export function ContactBand() {
  return (
    <section
      aria-labelledby="contact-band"
      className="container-page pt-8 pb-16 md:pb-20"
    >
      <div
        className="relative isolate grid items-center gap-6 overflow-hidden rounded-card border border-rule px-7 shadow-card pt-12 sm:px-12 md:grid-cols-[1fr_1.1fr] md:py-10"
        style={sceneBackground}
      >
        <SceneShapes />
        <div className="md:py-6">
          <h2
            id="contact-band"
            className="max-w-xl text-h3 leading-tight font-medium tracking-[-0.02em] text-ink sm:text-h2"
          >
            Contact the office.
            <span className="block text-teal-deep">
              Enquiries by email or phone.
            </span>
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "primary", size: "lg" }),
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
                "px-5",
              )}
            >
              About the firm
            </Link>
          </div>
        </div>
        <ClientFileScene className="h-auto w-full" />
      </div>
    </section>
  );
}
