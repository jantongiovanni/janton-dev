import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TRY_LISTS } from './startdesk-content';
import { StartdeskComponent } from './startdesk.component';
import { throwConfetti } from './tries/confetti';

const ids = TRY_LISTS.flatMap(({ items }) => items.map(({ id }) => id));
const confetti = () => document.querySelectorAll('.sd-confetti').length;

describe('StartdeskComponent', () => {
  let fixture: ComponentFixture<StartdeskComponent>;

  const more = () => fixture.nativeElement.querySelector('.sd-onward') as HTMLButtonElement | null;
  const finish = (some: typeof ids) => {
    some.forEach((id) => fixture.componentInstance.onTried(id));
    fixture.detectChanges();
  };

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    fixture = TestBed.createComponent(StartdeskComponent);
    fixture.detectChanges();
  });

  it('celebrates once everything on the lists is done, and points down the page', () => {
    finish(ids.slice(1));
    expect(more()).toBeNull();
    expect(confetti()).toBe(0);
    finish(ids.slice(0, 1));
    expect(more()).not.toBeNull();
    expect(confetti()).toBe(1);

    // Only the first time.
    more()!.click();
    finish(ids);
    expect(more()).toBeNull();
    expect(confetti()).toBe(1);
  });

  it('takes its confetti along when it goes', () => {
    finish(ids);
    fixture.destroy();
    expect(confetti()).toBe(0);
  });

  it('throws none for visitors who asked for less motion', () => {
    spyOn(window, 'matchMedia').and.returnValue({ matches: true } as MediaQueryList);
    throwConfetti(document);
    expect(confetti()).toBe(0);
  });
});
