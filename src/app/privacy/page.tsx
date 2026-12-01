import type { Metadata } from "next";
import Link from "next/link";
import { GITHUB_REPO } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How rgctl.io handles analytics and privacy. Umami analytics is cookieless and does not use persistent identifiers.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--mute)]">
        rgctl.io
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[var(--ink)]">
        Privacy
      </h1>
      <p className="mt-2 text-sm text-[var(--mute)]">
        Last updated: 2026-12-01
      </p>

      <div className="prose-docs mt-10 space-y-5 text-[var(--body)] [&_a]:text-[var(--primary)] [&_a]:underline [&_h2]:mt-8 [&_h2]:font-[family-name:var(--font-serif)] [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-[var(--ink)]">
        <p>
          rgctl.io is a static documentation and marketing site for the rgctl
          open-source project. We keep data collection deliberately small.
        </p>

        <h2>Analytics</h2>
        <p>
          We use{" "}
          <a href="https://umami.is/" target="_blank" rel="noreferrer">
            Umami
          </a>{" "}
          for aggregate traffic analytics. Umami is cookieless and does not use
          persistent identifiers, cross-site tracking, or advertising profiles.
          It records aggregate page views and interaction events such as the
          page URL, referrer, browser, operating system, device type, and
          approximate country.
        </p>
        <p>
          We do not use Google Analytics, advertising pixels, session replay, or
          cross-site tracking on this site. If your browser sends Do Not Track,
          Umami is configured to respect it.
        </p>

        <h2>Local storage</h2>
        <p>
          The site stores your theme preference and, where applicable, other
          strictly functional UI preferences in your browser’s local storage.
          These are not analytics identifiers and are not sent to Umami.
        </p>

        <h2>Retention</h2>
        <p>
          Umami Cloud retains analytics according to the selected plan. Our
          current configuration uses the Hobby plan, which has a six-month
          retention period.
        </p>

        <h2>Third parties</h2>
        <p>
          Umami Cloud processes analytics on our behalf. Links to GitHub,
          Discord, and other external sites are governed by those sites’
          privacy policies.
        </p>

        <h2>Contact</h2>
        <p>
          Questions or requests about this site’s analytics can be opened at{" "}
          <a href={`${GITHUB_REPO}/issues`} target="_blank" rel="noreferrer">
            github.com/rgctl/rgctl/issues
          </a>{" "}
          or raised with the maintainers in the{" "}
          <Link href="/community/">community</Link>.
        </p>
      </div>
    </div>
  );
}
