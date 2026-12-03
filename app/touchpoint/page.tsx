import type { Metadata } from "next";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { RichText } from "@/components/ui/RichText";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import type { BrandColour } from "@/components/ui/colours";
import { site } from "@/content/site";
import { formatIssueDate, getIssues } from "@/lib/touchpoint";

export const metadata: Metadata = {
  title: "The Touchpoint – Charlie Ferris",
  description:
    "A weekly look at what's changing in customer experience, from AI in service to regulation and the companies getting it right.",
};

// Card colours take turns down the list.
const colours: BrandColour[] = ["marigold", "coral", "lime", "cobalt"];

export default function TouchpointPage() {
  const issues = getIssues();

  return (
    <>
      <Header />
      <main id="top">
        <Section tone="cobalt" className="pt-10! sm:pt-16!">
          <div className="flex max-w-3xl flex-col items-start gap-5">
            <p className="text-base font-bold text-cobalt-light sm:text-lg">
              {site.touchpoint.eyebrow}
            </p>
            <h1 className="headline text-5xl text-cream sm:text-6xl lg:text-7xl">
              {site.touchpoint.heading}
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-cream sm:text-xl">
              <RichText text={site.touchpoint.intro} />
            </p>
          </div>
        </Section>

        <Section tone="cream">
          {issues.length === 0 ? (
            <p className="text-lg text-body">{site.touchpoint.empty}</p>
          ) : (
            <ul className="grid gap-8 md:grid-cols-2">
              {issues.map((issue, i) => (
                <li key={issue.slug} className="flex">
                  <Card colour={colours[i % colours.length]} className="w-full">
                    <div>
                      <Tag colour={colours[i % colours.length]}>
                        {formatIssueDate(issue.date)}
                      </Tag>
                    </div>
                    <h2 className="headline text-3xl">{issue.title}</h2>
                    <p className="text-lg text-body">{issue.summary}</p>
                    <div className="mt-auto pt-2">
                      <Button href={`/touchpoint/${issue.slug}`}>
                        {site.touchpoint.readButton}
                      </Button>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          )}
        </Section>
      </main>
      <Footer />
    </>
  );
}
