import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';

const SITE = 'https://janton.dev';

export function siteUrl(path: string): string {
  return SITE + path;
}

export interface Page {
  /** As the server has it: every page but the homepage ends in a slash, and it redirects there from the address without one. */
  path: string;
  title: string;
  /** Shown under the title in search results and shared links. */
  description: string;
  /** The picture a shared link shows, 1200x630. Give a new picture a new name: apps keep the old one by its address. */
  share: { image: string; alt: string };
  /** Kept out of search results. Every other page belongs in src/sitemap.xml. */
  unlisted?: boolean;
  /** Facts about what's on the page, for search engines and AI tools, in schema.org's terms. */
  facts?: object[];
}

/** The same person on every page that mentions him; the homepage says more. */
export const JOE = { '@type': 'Person', '@id': siteUrl('/#joe'), name: 'Joe Antongiovanni', url: siteUrl('/') };

/** The site as a whole, which gives Google the name it shows above each result. */
export const WEBSITE = { '@type': 'WebSite', '@id': siteUrl('/#website'), name: 'janton.dev', url: siteUrl('/') };

/** What a page tells search engines, AI tools and apps that preview links. Each page sets its own as it opens. */
@Injectable({ providedIn: 'root' })
export class PageHead {
  private readonly doc = inject(DOCUMENT);
  private readonly title = inject(Title);

  set({ path, title, description, share, unlisted, facts }: Page): void {
    const url = siteUrl(path);
    this.title.setTitle(title);
    this.meta('name', 'description', description);
    // Search results may show the page's pictures at any size.
    this.meta('name', 'robots', unlisted ? 'noindex' : 'max-image-preview:large');
    this.put('link[rel="canonical"]', 'link', { rel: 'canonical', href: url });
    this.meta('property', 'og:type', 'website');
    this.meta('property', 'og:site_name', WEBSITE.name);
    this.meta('property', 'og:title', title);
    this.meta('property', 'og:description', description);
    this.meta('property', 'og:url', url);
    this.meta('property', 'og:image', siteUrl(share.image));
    this.meta('property', 'og:image:width', '1200');
    this.meta('property', 'og:image:height', '630');
    this.meta('property', 'og:image:alt', share.alt);
    // X takes the rest from the tags above.
    this.meta('name', 'twitter:card', 'summary_large_image');

    const jsonLd = 'script[type="application/ld+json"]';
    if (facts) {
      const graph = JSON.stringify({ '@context': 'https://schema.org', '@graph': facts });
      // Written so that no "<" in it can end the script early.
      this.put(jsonLd, 'script', { type: 'application/ld+json' }).textContent = graph.replace(/</g, '\\u003c');
    } else {
      this.doc.head.querySelector(jsonLd)?.remove();
    }
  }

  private meta(key: 'name' | 'property', name: string, content: string): void {
    this.put(`meta[${key}="${name}"]`, 'meta', { [key]: name, content });
  }

  /**
   * Changes an element of the head, or adds it right after the title. The end
   * of the head comes after all of the page's styles, further than some apps
   * read when they preview a link.
   */
  private put(selector: string, tag: string, attributes: Record<string, string>): Element {
    const { head } = this.doc;
    const element =
      head.querySelector(selector) ??
      head.insertBefore(this.doc.createElement(tag), head.querySelector('title')?.nextSibling ?? null);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    return element;
  }
}
