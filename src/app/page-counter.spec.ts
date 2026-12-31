import { DOCUMENT } from '@angular/common';
import { Injector, PLATFORM_ID, runInInjectionContext } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { PageCounter, counterAddress, countedPath } from './page-counter';

describe('countedPath', () => {
  it('drops the query and everything after #', () => {
    expect(countedPath('/startdesk?ref=reddit#install')).toBe('/startdesk');
    expect(countedPath('/startdesk/')).toBe('/startdesk');
    expect(countedPath('/#work')).toBe('/');
  });

  it('never counts the page for people who removed StartDesk', () => {
    expect(countedPath('/startdesk/removed#v=1.0.0')).toBeNull();
    expect(countedPath('/startdesk/removed/#v=1.0.0')).toBeNull();
  });
});

describe('counterAddress', () => {
  const view = { path: '/', title: 'janton.dev', referrer: '', search: '', screenWidth: 1920, automated: false };

  it('keeps only the parameters that say which link was used', () => {
    const sent = new URL(counterAddress({ ...view, search: '?ref=reddit&email=a%40b.c' }));
    expect(sent.origin + sent.pathname).toBe('https://stats.janton.dev/count');
    expect(sent.searchParams.get('q')).toBe('?ref=reddit');
    expect(sent.href).not.toContain('email');
  });

  it('marks browsers run by a script', () => {
    expect(new URL(counterAddress({ ...view, automated: true })).searchParams.get('b')).toBe('153');
    expect(new URL(counterAddress(view)).searchParams.has('b')).toBeFalse();
  });
});

describe('PageCounter', () => {
  let events: Subject<unknown>;
  let sent: URL[];
  let shown: () => void;
  let page: { visibilityState: string; title: string };

  function start(hostname = 'janton.dev', framed = false): void {
    events = new Subject();
    sent = [];
    const view: any = {
      screen: { width: 1440 },
      navigator: { webdriver: false, sendBeacon: (address: string) => sent.push(new URL(address)) },
    };
    view.parent = framed ? {} : view;
    page = {
      visibilityState: 'visible',
      title: 'A page',
      defaultView: view,
      referrer: 'https://www.reddit.com/',
      location: { hostname, search: '?ref=launch' },
      addEventListener: (_: string, listener: () => void) => (shown = listener),
      removeEventListener: () => {},
    } as any;
    const injector = Injector.create({
      providers: [
        { provide: DOCUMENT, useValue: page },
        { provide: PLATFORM_ID, useValue: 'browser' },
        { provide: Router, useValue: { events } },
      ],
    });
    runInInjectionContext(injector, () => new PageCounter().start());
  }

  async function open(url: string): Promise<void> {
    events.next(new NavigationEnd(1, url, url));
    await new Promise((resolve) => setTimeout(resolve));
  }

  const paths = () => sent.map((address) => address.searchParams.get('p'));

  it('counts each page once, and where the visitor came from only on arrival', async () => {
    start();
    await open('/startdesk');
    await open('/startdesk#install');
    await open('/startdesk/privacy');
    expect(paths()).toEqual(['/startdesk', '/startdesk/privacy']);
    expect(sent[0].searchParams.get('r')).toBe('https://www.reddit.com/');
    expect(sent[0].searchParams.get('q')).toBe('?ref=launch');
    expect(sent[1].searchParams.has('r')).toBeFalse();
    expect(sent[1].searchParams.has('q')).toBeFalse();
  });

  it('sends nothing from the page for people who removed StartDesk', async () => {
    start();
    await open('/startdesk/removed#v=1.0.0');
    expect(sent).toEqual([]);
  });

  it('sends nothing from another host or from inside a frame', async () => {
    start('localhost');
    await open('/');
    expect(sent).toEqual([]);
    start('janton.dev', true);
    await open('/');
    expect(sent).toEqual([]);
  });

  it('waits until a page opened in the background is looked at', async () => {
    start();
    page.visibilityState = 'hidden';
    await open('/');
    expect(sent).toEqual([]);
    page.visibilityState = 'visible';
    shown();
    expect(paths()).toEqual(['/']);
  });
});
