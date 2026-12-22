import { site, hero, cta, footer } from "@/content/site";
import { basePath } from "@/lib/base-path";

/**
 * The whole website: one screen. Photograph behind, lockup and email
 * across the top, promise and demonstration request bottom left, the
 * Configure · Capture · Confirm line along the base.
 */
export default function Home() {
  return (
    <div className="screen">
      <div className="screen__media" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${basePath}/media/hero-anchored-slope.webp`}
          alt=""
          width={1500}
          height={900}
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <header className="masthead">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="masthead__logo"
          src={`${basePath}/brand/tacedge-lockup-lime-leaf.svg`}
          alt="TACEDGE"
          width={137}
          height={27}
        />
        <a className="masthead__email" href={`mailto:${site.email}`}>
          {site.email}
        </a>
      </header>

      <main className="promise">
        <h1 className="promise__headline">
          {hero.headlineLines.map((line, i) => (
            <span
              key={line}
              className={i === hero.headlineLines.length - 1 ? "promise__accent" : undefined}
            >
              {line}{" "}
            </span>
          ))}
        </h1>
        <p className="promise__sub">{hero.subhead}</p>
        <a className="promise__cta" href={cta.href}>
          {cta.label}
        </a>
      </main>

      <footer className="baseline">
        <p className="baseline__stages">
          {footer.stages.map((stage) => (
            <span key={stage}>{stage} </span>
          ))}
        </p>
        <p className="baseline__production">{footer.production}</p>
      </footer>

    </div>
  );
}
