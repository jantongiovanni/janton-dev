import { installTarget } from '../startdesk-content';

describe('installTarget', () => {
  const chrome = 'https://example.com/chrome';

  it('says every store is coming soon before any listing is up', () => {
    const none = { chrome: null, edge: null, firefox: null };
    expect(installTarget('edge', none)).toEqual({
      browser: 'edge',
      name: 'Edge',
      href: null,
      others: [],
      soon: 'Chrome, Edge and Firefox',
      notify: 'button',
    });
  });

  it('links the stores that have it and names the rest', () => {
    const one = { chrome, edge: null, firefox: null };
    const forChrome = installTarget('chrome', one);
    expect(forChrome.href).toBe(chrome);
    expect(forChrome.others).toEqual([]);
    expect(forChrome.soon).toBe('Edge and Firefox');
    const forFirefox = installTarget('firefox', one);
    expect(forFirefox.href).toBeNull();
    expect(forFirefox.others.map(({ name }) => name)).toEqual(['Chrome']);
  });

  it('offers the email about Firefox until StartDesk is there', () => {
    const waiting = { chrome, edge: null, firefox: null };
    expect(installTarget('firefox', waiting).notify).toBe('form');
    expect(installTarget('chrome', waiting).notify).toBe('button');
    const ready = { ...waiting, firefox: 'https://example.com/firefox' };
    expect(installTarget('firefox', ready).notify).toBeNull();
    expect(installTarget('chrome', ready).notify).toBeNull();
  });
});
