import Link from "next/link";
import articles from "@/lib/article-directory.json";
import { contentDateISO } from "@/lib/content-date";
import { ArticleSchema } from "./Schema";
import { MarkdownSection } from "./MarkdownSection";
import { FAQSchema } from "./Schema";
import { extractFAQs } from "@/lib/faq";
import { extractHeadings } from "@/lib/headings";
import { TableOfContents } from "./TableOfContents";
import React from "react";

export function SplitArticle({
  content,
  injections = {},
}: {
  content: string;
  injections?: Record<number, React.ReactNode>;
}) {
  const info=articles.find(a => a.heading === content.match(/^# (.+)$/m)?.[1]);
  const dateModified=contentDateISO(content.match(/<!--\s*last-updated:\s*([^>]+?)\s*-->/)?.[1]);
  const faqs = extractFAQs(content);
  const headings = extractHeadings(content);

  const stripped = content
    .replace(/^<!--.*?-->\n?/m, "")
    .replace(/^#\s+.+\n/m, "")
    .replace(/^\*Written by.+\*\n?/m, "")
    .replace(/^\*Last updated.+\*\n?/m, "")
    .replace(/^\*Evidence-based.+\*\n?/m, "")
    .replace(/^---\n?/m, "")
    .trim();

  const parts = stripped.split(/(?=^## )/m).filter((s) => s.trim());

  const getSectionId = (section: string) => {
    const headingMatch = section.match(/^## (.+)$/m);
    if (!headingMatch) return undefined;
    return headingMatch[1]
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 60);
  };

  const hasTOC = headings.length > 2;

  const articleContent = (
    <article id="article-content" className="mb-8 min-w-0 scroll-mt-20">
      {parts.map((section, i) => (
        <React.Fragment key={i}>
          <div id={getSectionId(section)} className="scroll-mt-24">
            <MarkdownSection content={section} />
          </div>
          {injections[i] && (
            <div className="my-2">{injections[i]}</div>
          )}
        </React.Fragment>
      ))}
    </article>
  );

  return (
    <>
      {info && <ArticleSchema title={info.title} description={info.title} url={info.route} category={info.category} dateModified={dateModified} />}
      {faqs.length > 0 && <FAQSchema faqs={faqs} />}
      {hasTOC ? (
        <div className="flex gap-0" style={{ alignItems: "stretch" }}>
          <div className="hidden lg:block w-[200px] shrink-0 pr-6 pt-2 relative">
            <TableOfContents headings={headings} />
          </div>
          <div className="flex-1 min-w-0 lg:pl-6 lg:border-l lg:border-slate-200">
            {articleContent}
          </div>
        </div>
      ) : (
        articleContent
      )}
      {info && <aside aria-label="Related reading" className="my-8 rounded-xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-bold mb-3">Related reading</h2><ul className="space-y-3">{info.related.map(item => <li key={item.route}><Link className="text-brand-700 underline" href={item.route}>{item.title}</Link></li>)}</ul></aside>}
    </>
  );
}
