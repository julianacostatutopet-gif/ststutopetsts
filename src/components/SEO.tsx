import React, { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  type?: 'website' | 'article' | 'category';
  articleData?: {
    headline: string;
    image: string;
    datePublished: string;
    dateModified: string;
    authorName: string;
    content: string;
    url: string;
  };
  breadcrumbData?: { name: string; item: string }[];
}

export default function SEO({ title, description, type = 'website', articleData, breadcrumbData }: SEOProps) {
  const siteName = "TutoPet";
  const baseUrl = "https://tutopet.com.br"; // Ajuste para o seu domínio real

  useEffect(() => {
    if (title) {
      document.title = title;
    }
    
    if (description) {
      let metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', description);
      } else {
        const meta = document.createElement('meta');
        meta.name = "description";
        meta.content = description;
        document.head.appendChild(meta);
      }
    }
  }, [title, description]);

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": siteName,
    "url": baseUrl,
    "logo": `${baseUrl}/logo.png`,
    "sameAs": [
      "https://facebook.com/tutopet",
      "https://instagram.com/tutopet"
    ]
  };

  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": siteName,
    "url": baseUrl,
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${baseUrl}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };

  let jsonLD: any = [organizationSchema, webSiteSchema];

  // Article Schema
  if (type === 'article' && articleData) {
    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": articleData.headline,
      "image": [articleData.image],
      "datePublished": articleData.datePublished,
      "dateModified": articleData.dateModified || articleData.datePublished,
      "author": [{
        "@type": "Person",
        "name": articleData.authorName,
        "url": `${baseUrl}/sobre`
      }],
      "publisher": {
        "@type": "Organization",
        "name": siteName,
        "logo": {
          "@type": "ImageObject",
          "url": `${baseUrl}/logo.png`
        }
      },
      "description": description,
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": articleData.url
      }
    };
    jsonLD.push(articleSchema);
  }

  // Breadcrumb Schema
  if (breadcrumbData) {
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": breadcrumbData.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": item.name,
        "item": item.item.startsWith('http') ? item.item : `${baseUrl}${item.item}`
      }))
    };
    jsonLD.push(breadcrumbSchema);
  }

  return (
    <script type="application/ld+json">
      {JSON.stringify(jsonLD)}
    </script>
  );
}
