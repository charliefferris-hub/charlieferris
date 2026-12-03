import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { formatIssueDate, getIssue, getIssues } from "@/lib/touchpoint";

// Every issue in content/touchpoint is built as a static page.
// Any other slug falls through to notFound() below.
export function generateStaticParams() {
  return getIssues().map((issue) => ({ slug: issue.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/touchpoint/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const issue = getIssue(slug);
  if (!issue) return {};
  return {
    title: `${issue.title} – The Touchpoint`,
    description: issue.summary,
  };
}

export default function IssuePage({ params }: PageProps<"/touchpoint/[slug]">) {
  return (
    <>
      <Header />
      <main id="top">
        <Suspense fallback={<IssueFallback />}>
          <IssueContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

async function IssueContent({
  params,
}: {
  params: PageProps<"/touchpoint/[slug]">["params"];
}) {
  const { slug } = await params;
  const issue = getIssue(slug);
  if (!issue) notFound();

  return (
    <>
      <Section tone="cobalt" className="pt-10! sm:pt-16!">
        <div className="flex max-w-3xl flex-col items-start gap-5">
          <BackLink />
          <p className="text-base font-bold text-cobalt-light sm:text-lg">
            {site.touchpoint.heading} · {formatIssueDate(issue.date)}
          </p>
          <h1 className="headline text-4xl text-cream sm:text-5xl lg:text-6xl">
            {issue.title}
          </h1>
        </div>
      </Section>

      <Section tone="cream">
        <article
          className="touchpoint-prose mx-auto max-w-2xl"
          dangerouslySetInnerHTML={{ __html: issue.html }}
        />
        <p className="mx-auto mt-16 max-w-2xl border-t-2 border-cobalt-light pt-6 text-sm text-body">
          {site.touchpoint.smallPrint}
        </p>
      </Section>
    </>
  );
}

function BackLink() {
  return (
    <Link
      href="/touchpoint"
      className="focus-ring rounded-button font-bold text-cobalt-light underline-offset-4 hover:underline"
    >
      ← {site.touchpoint.backLink}
    </Link>
  );
}

// Shown only for a moment, if ever: every issue is built ahead of time.
function IssueFallback() {
  return (
    <Section tone="cobalt" className="pt-10! sm:pt-16!">
      <div className="flex max-w-3xl flex-col items-start gap-5">
        <BackLink />
        <p className="text-base font-bold text-cobalt-light sm:text-lg">
          {site.touchpoint.heading}
        </p>
      </div>
    </Section>
  );
}
