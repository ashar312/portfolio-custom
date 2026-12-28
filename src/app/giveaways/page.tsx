import { statSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { HoverLetters } from "@/components/HoverLetters";
import { Line, Reveal } from "@/components/Reveal";
import { giveaways, giveawaysPage, meta, type Giveaway } from "@/lib/content";

const title = `${giveawaysPage.label} — ${meta.name}`;

export const metadata: Metadata = {
  title,
  description: giveawaysPage.intro,
  openGraph: { title, description: giveawaysPage.intro, type: "website" },
};

/** Runs at build time, so a missing file fails the build instead of 404ing. */
function fileSize(file: string) {
  const { size } = statSync(path.join(process.cwd(), "public", "giveaways", file));
  return size < 1024 * 1024
    ? `${Math.max(1, Math.round(size / 1024))} KB`
    : `${(size / 1024 / 1024).toFixed(1)} MB`;
}

function GiveawayAction({ item }: { item: Giveaway }) {
  const className =
    "label hover-signal inline-flex items-center gap-3 border border-signal px-6 py-4 text-bone";

  if (item.file) {
    return (
      <a
        className={className}
        href={`/giveaways/${item.file}`}
        download
        aria-label={`${giveawaysPage.download} ${item.title}`}
      >
        {giveawaysPage.download} ↓
        <span className="text-mute">{fileSize(item.file)}</span>
      </a>
    );
  }

  return (
    <a
      className={className}
      href={item.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${giveawaysPage.openRepo}: ${item.title}`}
    >
      {giveawaysPage.openRepo} ↗
    </a>
  );
}

export default function GiveawaysPage() {
  return (
    <main className="relative z-20 pt-8 pb-[12vh]">
      <Reveal as="header" className="shell">
        <div className="flex items-start justify-between gap-8">
          <span className="label">
            {meta.name} / {giveawaysPage.label}
          </span>
          <Link className="label hover-signal" href="/">
            <HoverLetters text={giveawaysPage.back} />
          </Link>
        </div>

        <h1 className="display mt-[14vh] text-[clamp(3.25rem,10vw,10rem)]">
          <Line delay={0.05}>{giveawaysPage.title[0]}</Line>
          <Line delay={0.15}>
            <em className="italic text-signal">{giveawaysPage.title[1]}</em>
          </Line>
        </h1>

        <p
          className="fade mt-8 max-w-xl text-mute"
          style={{ "--d": "0.3s" } as React.CSSProperties}
        >
          {giveawaysPage.intro}
        </p>
      </Reveal>

      <section className="shell mt-[10vh]">
        <div className="flex items-end justify-between border-t border-hairline py-6">
          <h2 className="label">{giveawaysPage.listLabel}</h2>
          <span className="label">{String(giveaways.length).padStart(2, "0")}</span>
        </div>

        <ul>
          {giveaways.map((item) => (
            <Reveal
              as="li"
              key={item.id}
              className="grid gap-6 border-t border-hairline py-10 md:grid-cols-12 md:gap-10"
            >
              <div className="fade md:col-span-4">
                <span className="label">{item.kind}</span>
                <h3 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-none">
                  {item.title}
                </h3>
              </div>

              <div className="fade md:col-span-5">
                <p className="max-w-prose text-bone/90">{item.blurb}</p>
                {item.usage && (
                  <p className="mt-4 max-w-prose text-sm text-mute">{item.usage}</p>
                )}
                <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                  {item.tags.map((tag) => (
                    <li key={tag} className="label">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="fade md:col-span-3 md:justify-self-end">
                <GiveawayAction item={item} />
              </div>
            </Reveal>
          ))}
        </ul>
      </section>
    </main>
  );
}
