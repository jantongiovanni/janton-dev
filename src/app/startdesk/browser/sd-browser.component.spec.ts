import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TryId } from '../startdesk-content';
import { SdBrowserComponent } from './sd-browser.component';

describe('SdBrowserComponent', () => {
  let fixture: ComponentFixture<SdBrowserComponent>;
  let demo: Window;
  let posted: jasmine.Spy;
  let tried: TryId[];

  /** Stands in for the demo inside the frame, which posts from its own window. */
  function demoSays(data: unknown, source: Window = demo, origin = window.location.origin): void {
    window.dispatchEvent(new MessageEvent('message', { data, source, origin }));
    fixture.detectChanges();
  }

  beforeEach(() => {
    fixture = TestBed.createComponent(SdBrowserComponent);
    fixture.componentRef.setInput('desktop', 'everyday');
    fixture.componentRef.setInput('live', true);
    tried = [];
    fixture.componentInstance.tried.subscribe((id) => tried.push(id));
    fixture.detectChanges();
    demo = fixture.nativeElement.querySelector('iframe').contentWindow;
    posted = spyOn(demo, 'postMessage');
  });

  it('has one StartDesk tab', () => {
    const tabs = fixture.nativeElement.querySelectorAll('.sd-tab');
    expect(tabs.length).toBe(1);
    expect(tabs[0].textContent.trim()).toBe('StartDesk');
  });

  it('holds a pick until the demo is ready, then starts it', () => {
    fixture.componentInstance.startTry('search');
    expect(posted).not.toHaveBeenCalled();
    demoSays({ type: 'startdesk-demo:ready', load: '1' });
    expect(posted).toHaveBeenCalledOnceWith({ type: 'startdesk-demo:show', id: 'search' }, window.location.origin);
  });

  it('hears what the visitor has done from the demo only, and only what is on the lists', () => {
    demoSays({ type: 'startdesk-demo:did', id: 'move-cards' });
    demoSays({ type: 'startdesk-demo:did', id: 'something-else' });
    demoSays({ type: 'startdesk-demo:did', id: 'search' }, window);
    expect(tried).toEqual(['move-cards']);
  });

  it('goes back to StartDesk from a pretend tab to start a pick', () => {
    demoSays({ type: 'startdesk-demo:ready', load: '1' });
    demoSays({ type: 'startdesk-demo:open', tabs: [{ title: 'Docker', url: 'https://hub.docker.com/', icon: null }] });
    fixture.nativeElement.querySelectorAll('.sd-tab')[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.site).not.toBeNull();
    fixture.componentInstance.startTry('change-icon');
    expect(fixture.componentInstance.site).toBeNull();
    expect(posted).toHaveBeenCalledWith({ type: 'startdesk-demo:show', id: 'change-icon' }, window.location.origin);
  });
});
