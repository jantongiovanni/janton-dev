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
    expect(picked).toEqual(['switch-desktop']);
  });

  it('checks off what has been done and counts it', () => {
    fixture.componentRef.setInput('done', new Set<TryId>(['search', 'keep-tab', 'make-folder']));
    fixture.detectChanges();
    expect(host.querySelectorAll('.sd-try.is-done').length).toBe(3);
    const counts = Array.from(host.querySelectorAll('.sd-try-count'), (el) => el.textContent);
    expect(counts).toEqual(['2/5', '1/5']);
    expect(host.querySelector('[role="status"]')?.textContent).toBe('3 of 10 things tried');
  });

  it('knows a Mac by its platform', () => {
    expect(isApplePlatform('MacIntel')).toBeTrue();
    expect(isApplePlatform('Win32')).toBeFalse();
  });
});
