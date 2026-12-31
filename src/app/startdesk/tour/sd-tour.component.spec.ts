import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SdTourComponent } from './sd-tour.component';

describe('SdTourComponent', () => {
  let fixture: ComponentFixture<SdTourComponent>;
  let film: HTMLVideoElement;
  let paused: boolean;

  const button = () => fixture.nativeElement.querySelector('.sd-tour-toggle') as HTMLButtonElement;
  const show = (still: string | null) => {
    fixture.componentRef.setInput('still', still);
    fixture.detectChanges();
  };

  function create({ lessMotion = false } = {}): void {
    spyOn(window, 'matchMedia').and.returnValue({ matches: lessMotion } as MediaQueryList);
    // Only the tests say what's on screen.
    spyOn(IntersectionObserver.prototype, 'observe');
    fixture = TestBed.createComponent(SdTourComponent);
    fixture.componentRef.setInput('still', null);
    film = fixture.nativeElement.querySelector('video');
    paused = true;
    spyOnProperty(film, 'paused').and.callFake(() => paused);
    spyOn(film, 'play').and.callFake(async () => void (paused = false));
    spyOn(film, 'pause').and.callFake(() => void (paused = true));
    fixture.detectChanges();
  }

  it('plays while enough of it is on screen', () => {
    create();
    expect(film.muted).toBeTrue();
    fixture.componentInstance.onSeen(0.4);
    expect(paused).toBeTrue();
    fixture.componentInstance.onSeen(0.7);
    expect(paused).toBeFalse();
    fixture.componentInstance.onSeen(0.4);
    expect(paused).toBeFalse();
    fixture.componentInstance.onSeen(0.1);
    expect(paused).toBeTrue();
  });

  it('stays paused once the visitor pauses it', () => {
    create();
    fixture.componentInstance.onSeen(1);
    button().click();
    expect(paused).toBeTrue();
    fixture.componentInstance.onSeen(0);
    fixture.componentInstance.onSeen(1);
    expect(paused).toBeTrue();
    button().click();
    expect(paused).toBeFalse();
  });

  it('waits for a tap where less motion was asked for', () => {
    create({ lessMotion: true });
    fixture.componentInstance.onSeen(1);
    expect(paused).toBeTrue();
    button().click();
    expect(paused).toBeFalse();
  });

  it('steps aside for a still of any Desktop, then carries on', () => {
    create();
    fixture.componentInstance.onSeen(1);
    for (const [id, name] of [
      ['everyday', 'Everyday'],
      ['developer', 'Developer'],
    ]) {
      show(id);
      expect(paused).toBeTrue();
      expect(fixture.nativeElement.querySelector('.sd-tour-caption').textContent).toContain(name);
    }
    show(null);
    expect(paused).toBeFalse();
    expect(fixture.nativeElement.querySelector('.sd-tour-desk')).toBeNull();
  });
});
