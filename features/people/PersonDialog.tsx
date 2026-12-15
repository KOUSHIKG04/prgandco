"use client";

import type { ReactNode } from "react";
import { XIcon } from "lucide-react";
import { LinkedInIcon } from "@/components/LinkedInIcon";
import { buttonVariants } from "@/components/ui/kgcraft-button-variants";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type DialogPerson = {
  name: string;
  role: string;
  photo: string | null;
  photoAlt: string | null;
  linkedin: string | null;
};

/**
 * About page: clicking a Team card opens a pop-up with the photo on the left
 * and the person's profile on the right (owner's request, 14 Dec 2026). The
 * card goes in `children`; its name is a `PersonDialogTrigger`.
 */
export function PersonDialog({
  person,
  bioHtml,
  children,
}: {
  person: DialogPerson;
  bioHtml: string;
  children: ReactNode;
}) {
  return (
    <Dialog>
      {children}
      <DialogContent
        showCloseButton={false}
        className="max-h-[90svh] gap-0 overflow-y-auto rounded-card bg-white p-0 sm:max-w-4xl sm:overflow-hidden"
      >
        {/* First in the pop-up, so it takes the focus on opening and the
            pop-up opens at the top. */}
        <div className="absolute top-4 right-4 z-10">
          <DialogClose
            className={buttonVariants({
              variant: "outline",
              size: "sm",
              className: "size-9! px-0!",
            })}
          >
            <XIcon aria-hidden className="size-5" strokeWidth={2.25} />
            <span className="sr-only">Close</span>
          </DialogClose>
        </div>
        {/* From the small breakpoint up, the photo stays still and only the
            right-hand column (name, designation, profile) scrolls (owner's
            request, 14 Dec 2026). On phones the whole pop-up scrolls. */}
        <div className="grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          {person.photo && (
            <div className="relative aspect-[4/5] bg-mist sm:aspect-auto">
              {/* Plain <img>: already sized (720 × 900) when added. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={person.photo}
                alt={person.photoAlt ?? ""}
                width={720}
                height={900}
                className="absolute inset-0 size-full object-cover object-top"
              />
              {/* LinkedIn on the photo, bottom right, over a soft dark fade
                  (owner's request, 14 Dec 2026). */}
              {person.linkedin && (
                <>
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-ink/60 to-transparent"
                  />
                  <a
                    href={person.linkedin}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="absolute right-4 bottom-4 rounded-btn text-white transition-opacity outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <LinkedInIcon className="size-8" />
                    <span className="sr-only">
                      LinkedIn profile of {person.name} (opens in a new tab)
                    </span>
                  </a>
                </>
              )}
            </div>
          )}
          {/* The name and designation stay at the top; only the profile
              below them scrolls (owner's request, 14 Dec 2026). */}
          <div className="sm:flex sm:max-h-[90svh] sm:flex-col">
            <div className="px-6 pt-6 sm:px-8 sm:pt-8">
              {/* The size sits on the inner span: the dialog's own text-base
                  would win over a custom size class on the title. */}
              <DialogTitle className="pr-10 font-semibold text-ink">
                <span className="text-h3 leading-tight">{person.name}</span>
              </DialogTitle>
              <DialogDescription className="mt-1 text-base text-slate">
                {person.role}
              </DialogDescription>
            </div>
            <div
              lang="en"
              className="prose-firm prose-about prose-profile mt-6 max-w-none px-6 pb-6 text-ui text-justify hyphens-auto sm:min-h-0 sm:flex-1 sm:overflow-y-auto sm:px-8 sm:pb-8 [&>:first-child]:mt-0"
              dangerouslySetInnerHTML={{ __html: bioHtml }}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** The person's name on the card; it covers the whole card, so a click
 * anywhere on the card opens the pop-up. */
export function PersonDialogTrigger({ children }: { children: ReactNode }) {
  return (
    <DialogTrigger className="block w-full cursor-pointer text-lg font-semibold text-ink outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:ring-2 focus-visible:after:ring-teal-deep">
      {children}
    </DialogTrigger>
  );
}
