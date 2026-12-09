"use client";

import { ShieldCheck } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import Link from "next/link";

import { AskForm } from "@/components/ui/AskForm";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { whatsappHref } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";
import { TextReveal } from "@/components/ui/TextReveal";
import { useContent } from "@/i18n/LanguageProvider";
import { LanguageSelect } from "@/components/ui/LanguageSelect";

/**
 * Footer body (client, so it follows the chosen language). The copyright year
 * comes from the server wrapper in Footer.tsx.
 *
 * Big gradient footer. On large screens it is pinned underneath the page
 * (sticky bottom, below `main` in z-order) so the content above slides away
 * to reveal it.
 */
export function FooterContent({ year }: { year: ReactNode }) {
  const { ask: askContent, legalNav, mainNav, navCta, navStrings, biz } = useContent();
  const { contact, socials } = siteConfig;
  const hasContact = Boolean(contact.email || contact.phone || contact.city);

  return (
    <footer className="grain relative z-0 overflow-hidden border-t-4 border-accent bg-[linear-gradient(160deg,var(--background)_0%,#22160f_40%,#5a2c14_80%,#9a4a18_100%)] lg:sticky lg:bottom-0">
      <Container className="flex min-h-[80svh] flex-col justify-between gap-16 py-14 md:py-20">
        <div aria-hidden="true" className="flex items-end gap-5 md:gap-8">
          <Image
            src="/brand/resto-mark-light.png"
            alt=""
            width={531}
            height={598}
            className="h-[clamp(4.5rem,13vw,11.5rem)] w-auto"
          />
          <div className="font-display text-[clamp(3.5rem,11vw,10rem)] leading-[0.85] font-bold tracking-[-0.05em] text-accent">
            {siteConfig.logoLines.map((line, index) => (
              <TextReveal
                key={line}
                as="p"
                by="char"
                text={line}
                delay={index * 0.15}
                stagger={0.03}
                className="block"
              />
            ))}
          </div>
        </div>

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <nav aria-label={navStrings.footerNavLabel} className="lg:col-span-3">
            <h2 className="mb-5 eyebrow font-sans text-muted">
              {navStrings.exploreHeading}
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm font-medium">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="mb-5 eyebrow font-sans text-muted">
              {navStrings.footerContactHeading}
            </h2>
            {hasContact ? (
              <address className="flex flex-col gap-2.5 text-sm not-italic">
                {contact.email && (
                  <a
                    href={`mailto:${contact.email}`}
                    className="break-all hover:text-accent"
                  >
                    {contact.email}
                  </a>
                )}
                {contact.phone && (
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="hover:text-accent"
                  >
                    {contact.phone}
                  </a>
                )}
                {contact.whatsapp && (
                  <a
                    href={whatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-[#25D366] hover:text-foreground"
                  >
                    <SocialIcon platform="whatsapp" className="size-4" />
                    WhatsApp · {contact.whatsapp}
                  </a>
                )}
                {contact.city && (
                  <span className="text-foreground/75">{contact.city}</span>
                )}
              </address>
            ) : (
              <Link href={navCta.href} className="text-sm font-medium hover:text-accent">
                {navCta.label} →
              </Link>
            )}
            {socials.length > 0 && (
              <div className="mt-7">
                <p className="mb-3 eyebrow font-sans text-muted">{biz.ui.followUs}</p>
                <SocialLinks />
              </div>
            )}
          </div>

          <div className="md:col-span-2 lg:col-span-5 lg:col-start-8">
            <h2 className="mb-5 eyebrow font-sans text-muted">{askContent.label}</h2>
            <AskForm
              id="footer"
              placeholder={askContent.placeholder}
              submitLabel={askContent.submitLabel}
            />
          </div>
        </div>

        <Link
          href="/#support"
          className="inline-flex items-center gap-3 self-start rounded-full border border-gold/40 bg-black/30 py-1.5 pr-5 pl-1.5 text-sm text-foreground/90 transition-colors hover:border-gold max-sm:flex-col max-sm:items-start max-sm:gap-2 max-sm:rounded-2xl max-sm:p-3"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold to-accent px-3 py-1 font-semibold whitespace-nowrap text-black">
            <ShieldCheck className="size-4" aria-hidden="true" />
            {biz.support.badge}
          </span>
          {biz.support.footer}
        </Link>

        <div className="flex flex-col gap-6 border-t border-foreground/15 pt-6 text-xs text-foreground/70 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.name}. {navStrings.rightsReserved}
          </p>
          <LanguageSelect />
          <ul className="flex gap-6">
            {legalNav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
