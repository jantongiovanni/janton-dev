import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TRY_LISTS, TryId, isApplePlatform } from '../startdesk-content';
import { SdTriesComponent } from './sd-tries.component';

describe('SdTriesComponent', () => {
  let fixture: ComponentFixture<SdTriesComponent>;
  let host: HTMLElement;

  const rows = () => Array.from(host.querySelectorAll<HTMLButtonElement>('.sd-try'));

  beforeEach(() => {
    fixture = TestBed.createComponent(SdTriesComponent);
    fixture.componentRef.setInput('done', new Set<TryId>());
    fixture.detectChanges();
    host = fixture.nativeElement;
  });

  it('lists every thing to try once, half on each side', () => {
    const ids = TRY_LISTS.flatMap(({ items }) => items.map(({ id }) => id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(rows().length).toBe(ids.length);
    expect(TRY_LISTS[0].items.length).toBe(TRY_LISTS[1].items.length);
  });

  it('asks for the one that is clicked', () => {
    const picked: TryId[] = [];
    fixture.componentInstance.pick.subscribe((id) => picked.push(id));
    rows()[1].click();
    expect(picked).toEqual(['move-cards']);
  });

  it('checks off what has been done and counts it', () => {
    fixture.componentRef.setInput('done', new Set<TryId>(['move-card', 'make-folder', 'search']));
    fixture.detectChanges();
    expect(host.querySelectorAll('.sd-try.is-done').length).toBe(3);
    const counts = Array.from(host.querySelectorAll('.sd-try-count'), (el) => el.textContent);
    expect(counts).toEqual(['2/5', '1/5']);
    expect(host.querySelector('[role="status"]')?.textContent).toBe('3 of 10 things tried');
  });

  it('starts simple, leaving Search and the Desktop switcher for later', () => {
    const order = TRY_LISTS.flatMap(({ items }) => items.map(({ id }) => id));
    expect(order[0]).toBe('move-card');
    expect(TRY_LISTS.map(({ items }) => items[0].id)).not.toContain('search');
    expect(TRY_LISTS.map(({ items }) => items[0].id)).not.toContain('switch-desktop');
  });

  it('rings the first item until one is picked', () => {
    const cued = () => rows().map((row) => row.classList.contains('is-cued'));
    expect(cued()).toEqual(rows().map((_, i) => i === 0));
    expect(rows()[0].textContent).toContain('Click to try');
    rows()[3].click();
    fixture.detectChanges();
    expect(cued()).not.toContain(true);
  });

  it('rings the next one each time something has been done, until it is picked', () => {
    const cued = () => host.querySelector('.is-cued .sd-try-title')?.textContent;
    const finish = (...ids: TryId[]) => {
      fixture.componentRef.setInput('done', new Set<TryId>(ids));
      fixture.detectChanges();
    };
    rows()[0].click();
    fixture.detectChanges();
    expect(cued()).toBeUndefined();

    finish('move-card');
    expect(cued()).toBe('Move a few at once');
    rows()[1].click();
    fixture.detectChanges();
    expect(cued()).toBeUndefined();

    // From the end of one list to the start of the other, over what's done already.
    finish('move-card', 'undo-delete');
    expect(cued()).toBe('Open a tab group');
    // And from the very end back to the first one that was skipped.
    finish('move-card', 'undo-delete', 'search');
    expect(cued()).toBe('Move a few at once');
  });

  it('rings nothing once everything has been done', () => {
    fixture.componentRef.setInput('done', new Set(TRY_LISTS.flatMap(({ items }) => items.map(({ id }) => id))));
    fixture.detectChanges();
    expect(host.querySelector('.is-cued')).toBeNull();
  });

  it('knows a Mac by its platform', () => {
    expect(isApplePlatform('MacIntel')).toBeTrue();
    expect(isApplePlatform('Win32')).toBeFalse();
  });
});
