import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/config/site";

/** Writing & Research section — compact list linking preprints and DEV.to articles. */
export function Writing() {
  return (
    <section
      id="writing"
      className="border-border scroll-mt-16 border-t px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-h2 mt-2 font-semibold tracking-tight">
              Writing &amp; Research
            </h2>
            <p className="text-foreground-muted mt-3 max-w-2xl text-base leading-relaxed">
              Preprints, engineering write-ups, and practical lessons from
              shipping AI systems.
            </p>
          </div>
          <a
            href={siteConfig.links.blog}
            target="_blank"
            rel="noreferrer"
            className="text-foreground-muted hover:text-foreground inline-flex shrink-0 items-center gap-1 font-mono text-xs transition-colors"
          >
            All articles on DEV.to <ArrowUpRight size={14} />
          </a>
        </div>

        <ul className="border-border mt-10 divide-y border-y">
          {siteConfig.writing.map((item) => (
            <li key={item.url}>
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="group hover:bg-card/60 -mx-3 flex flex-col gap-2 px-3 py-5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-foreground-subtle flex items-center gap-2 font-mono text-[11px] tracking-wider uppercase">
                    <span>{item.type}</span>
                    <span>·</span>
                    <span>{item.platform}</span>
                  </div>
                  <h3 className="text-foreground mt-1.5 text-base font-medium tracking-tight group-hover:underline group-hover:underline-offset-4">
                    {item.title}
                  </h3>
                </div>
                <div className="text-foreground-subtle flex shrink-0 items-center gap-3 font-mono text-xs">
                  <span>{item.date}</span>
                  <ArrowUpRight
                    size={16}
                    className="group-hover:text-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
