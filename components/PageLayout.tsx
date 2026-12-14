import type { ReactNode } from "react";
import { Breadcrumb, type Crumb } from "./Breadcrumb";
import { DraftBadge } from "./DraftBadge";

type Props = {
  title: string;
  /** Short text beside the title, such as a person's designation. */
  titleNote?: ReactNode;
  intro?: ReactNode;
  crumbs: Crumb[];
  draft?: boolean;
  children: ReactNode;
};

/** Standard inner page: breadcrumb, title block on a quiet band, then content. */
export function PageLayout({
  title,
  titleNote,
  intro,
  crumbs,
  draft,
  children,
}: Props) {
  return (
    <>
      <div className="border-b border-rule bg-mist">
        <div className="container-page pb-12 pt-8 md:pb-16 md:pt-10">
          <Breadcrumb crumbs={crumbs} />
          <div className="mt-4 max-w-3xl md:mt-5">
            {draft && <DraftBadge className="mb-4" />}
            {titleNote ? (
              <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
                <h1 className="text-h2 leading-[1.15] md:text-h1">{title}</h1>
                <p className="text-lg text-slate md:text-xl">{titleNote}</p>
              </div>
            ) : (
              <h1 className="text-h2 leading-[1.15] md:text-h1">{title}</h1>
            )}
            {intro && (
              <div className="mt-5 max-w-[60ch] text-lg leading-relaxed text-slate">
                {intro}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="container-page py-12 md:py-16">{children}</div>
    </>
  );
}
