import { blogs } from "@/app/data/blogs";
import SITE_CONFIG from "@/app/siteConfig";
import { BASE_URL, makeWebPageSchema, makeBreadcrumbSchema } from "./schemaHelpers";

const url = `${BASE_URL}/blogs`;

export const blogsSchema = [
  makeWebPageSchema({
    url,
    type: "CollectionPage",
    name: "Health Blogs",
    description: `Read educational articles on blood tests, normal reference ranges, and diagnostic screening guidance from ${SITE_CONFIG.name}.`,
  }),
  makeBreadcrumbSchema(url, [
    { name: "Home", href: "/" },
    { name: "Blogs", href: "/blogs" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${url}#articles`,
    name: "Health Articles",
    numberOfItems: blogs ? blogs.length : 0,
    itemListElement: (blogs || []).map((blog, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${BASE_URL}/blogs/${blog.slug}`,
      name: blog.title,
    })),
  },
];
