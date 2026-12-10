import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <div className="container-page py-24 md:py-32">
        <h1 className="text-[2.25rem] leading-tight">Page not found</h1>
        <p className="mt-4 max-w-[52ch] leading-relaxed text-slate">
          The page you requested does not exist or is not published.
        </p>
        <Link href="/" className="link mt-8 inline-block text-sm font-medium">
          Go to the home page
        </Link>
      </div>
    </SiteShell>
  );
}
