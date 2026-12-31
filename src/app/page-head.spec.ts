import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

const attribute = (selector: string, name = 'content') => document.head.querySelector(selector)?.getAttribute(name);

describe('PageHead', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter(routes)] }));

  it('gives every page its own details, and the sitemap has every page meant for search results', async () => {
    const harness = await RouterTestingHarness.create();
    const titles = new Set<string>();
    const descriptions = new Set<string | null | undefined>();
    const listed: string[] = [];
    const pages = routes.filter(({ redirectTo }) => redirectTo === undefined);

    for (const { path } of pages) {
      await harness.navigateByUrl(`/${path}`);
      const url = `https://janton.dev/${path && `${path}/`}`;
      titles.add(document.title);
      descriptions.add(attribute('meta[name="description"]'));
      expect(attribute('link[rel="canonical"]', 'href')).toBe(url);
      expect(attribute('meta[property="og:url"]')).toBe(url);
      expect(attribute('meta[property="og:title"]')).toBe(document.title);
      if (attribute('meta[name="robots"]') !== 'noindex') listed.push(url);

      const image = attribute('meta[property="og:image"]')!.replace('https://janton.dev', '');
      expect((await fetch(image)).ok).withContext(image).toBeTrue();
    }

    expect(titles.size).toBe(pages.length);
    expect(descriptions.size).toBe(pages.length);
    const sitemap = new DOMParser().parseFromString(await (await fetch('/sitemap.xml')).text(), 'text/xml');
    expect(Array.from(sitemap.querySelectorAll('loc'), (loc) => loc.textContent!)).toEqual(listed);
  });

  it('leaves nothing of the last page behind', async () => {
    const facts = () => document.head.querySelectorAll('script[type="application/ld+json"]');
    const harness = await RouterTestingHarness.create('/startdesk');
    expect(facts().length).toBe(1);
    expect(JSON.parse(facts()[0].textContent!)['@graph'].length).toBe(3);

    await harness.navigateByUrl('/startdesk/removed');
    expect(facts().length).toBe(0);
    expect(attribute('meta[name="robots"]')).toBe('noindex');

    await harness.navigateByUrl('/');
    expect(facts().length).toBe(1);
    expect(attribute('meta[name="robots"]')).not.toContain('noindex');
  });
});
