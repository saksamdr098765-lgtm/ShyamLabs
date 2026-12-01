import {
  BASE_URL,
  BUSINESS_ID,
  makeWebPageSchema,
  makeBreadcrumbSchema,
  makeFaqSchema,
  toAbsoluteUrl,
  toIso8601IST,
} from "./schemaHelpers";

export function getBlogSchema(blog) {
  const url = `${BASE_URL}/blogs/${blog.slug}`;
  const published = toIso8601IST(blog.publishedAt);
  const modified = toIso8601IST(blog.updatedAt || blog.publishedAt, published);

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
      },
      headline: blog.title,
      description: blog.excerpt,
      image: [toAbsoluteUrl(blog.coverImage)],
      datePublished: published,
      dateModified: modified,
      inLanguage: "en-IN",
      author: {
        "@type": "Organization",
        "@id": BUSINESS_ID,
      },
      publisher: {
        "@type": "Organization",
        "@id": BUSINESS_ID,
      },
      keywords: blog.tags,
      articleSection: blog.category,
      url,
    },
    makeWebPageSchema({
      url,
      type: "WebPage",
      name: blog.title,
      description: blog.excerpt,
      image: blog.coverImage,
    }),
    makeBreadcrumbSchema(url, [
      { name: "Home", href: "/" },
      { name: "Blogs", href: "/blogs" },
      { name: blog.title, href: `/blogs/${blog.slug}` },
    ]),
  ];

  if (blog.faq?.length) {
    schemas.push(makeFaqSchema(url, blog.faq));
  }

  return schemas;
}
