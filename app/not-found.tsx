import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Page not found · ${site.name}`,
  robots: { index: false, follow: true },
};

/* Static 404.html. Retired pages are redirected in public/_redirects,
   so this only catches genuinely unknown addresses. */
export default function NotFound() {
  return (
    <div className="screen">
      <main className="promise" style={{ marginBottom: "auto" }}>
        <h1 className="promise__headline" style={{ fontSize: "clamp(48px, 8vw, 96px)" }}>
          Page not found.
        </h1>
        <p className="promise__sub">This address is no longer in use.</p>
        <Link className="promise__cta" href="/">
          Go to tacedge.co.nz
        </Link>
      </main>
    </div>
  );
}
