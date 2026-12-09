import { ShieldCheck } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { LEGAL_UPDATED, type LegalDoc } from "@/content/legal";

/** Long-form legal document: header, three highlights, contents and sections. */
export function LegalPage({ doc, other }: { doc: LegalDoc; other: { label: string; href: string } }) {
  return (
    <article lang="en" className="pb-24 md:pb-32">
      <header className="relative overflow-hidden border-b border-foreground/10 bg-[radial-gradient(ellipse_70%_80%_at_20%_0%,rgba(217,120,42,0.16),transparent_70%)] pt-36 pb-14 md:pt-44 md:pb-20">
        <Container>
          <p className="flex items-center gap-2 eyebrow text-accent">
            <ShieldCheck className="size-4" aria-hidden="true" />
            Legal · India DPDP Act, 2023
          </p>
          <h1 className="mt-5 text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] font-semibold tracking-tight">
            {doc.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">{doc.summary}</p>
          <p className="mt-4 text-sm text-muted">Last updated: {LEGAL_UPDATED}</p>

          <ul className="mt-10 grid gap-3 md:grid-cols-3">
            {doc.highlights.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-foreground/10 bg-surface/60 p-5"
              >
                <p className="font-display text-lg font-semibold text-foreground">{item.title}</p>
                <p className="mt-1.5 text-sm text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </header>

      <Container className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <nav aria-label="Contents" className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow text-muted">Contents</p>
            <ol className="mt-4 space-y-2 border-l border-foreground/10 pl-4 text-sm">
              {doc.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-muted transition-colors hover:text-accent"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
            <Link
              href={other.href}
              className="mt-8 inline-flex text-sm text-accent underline-offset-4 hover:underline"
            >
              Read our {other.label} →
            </Link>
          </div>
        </nav>

        <div className="space-y-12 lg:col-span-8">
          {doc.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28">
              <h2 className="text-2xl font-semibold md:text-3xl">{section.title}</h2>
              <LegalBody lines={section.body} />
            </section>
          ))}

          <aside className="rounded-2xl border border-accent/30 bg-accent/10 p-6 md:p-8">
            <h2 className="text-xl font-semibold">Questions about this document?</h2>
            <p className="mt-2 text-foreground/80">
              Write to{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-accent underline-offset-4 hover:underline"
              >
                {siteConfig.contact.email}
              </a>{" "}
              or call{" "}
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className="text-accent underline-offset-4 hover:underline"
              >
                {siteConfig.contact.phone}
              </a>
              .
            </p>
          </aside>
        </div>
      </Container>
    </article>
  );
}

/** Paragraphs, with runs of "• " lines grouped into a list. */
function LegalBody({ lines }: { lines: string[] }) {
  const blocks: (string | string[])[] = [];
  for (const line of lines) {
    if (line.startsWith("• ")) {
      const last = blocks[blocks.length - 1];
      if (Array.isArray(last)) last.push(line.slice(2));
      else blocks.push([line.slice(2)]);
    } else {
      blocks.push(line);
    }
  }

  return (
    <div className="mt-4 space-y-4 leading-relaxed text-foreground/80">
      {blocks.map((block, index) =>
        Array.isArray(block) ? (
          <ul key={index} className="space-y-2 pl-1">
            {block.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p key={index}>{block}</p>
        ),
      )}
    </div>
  );
}
