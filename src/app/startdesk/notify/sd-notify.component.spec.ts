import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SendResult } from '../feedback-service';
import { FirefoxSignup, isEmail } from './firefox-signup';
import { SdNotifyComponent } from './sd-notify.component';

describe('SdNotifyComponent', () => {
  let fixture: ComponentFixture<SdNotifyComponent>;
  let page: HTMLElement;
  let send: jasmine.Spy<(email: string) => Promise<SendResult>>;

  const note = () => page.querySelector('[role=status]')!.textContent;

  async function submit(email: string): Promise<void> {
    page.querySelector('input')!.value = email;
    page.querySelector<HTMLButtonElement>('[type=submit]')!.click();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    send = spyOn<any>(TestBed.inject(FirefoxSignup), 'send').and.resolveTo('sent');
    fixture = TestBed.createComponent(SdNotifyComponent);
    page = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('says why it is there when it answers Add to Firefox', () => {
    expect(page.textContent).not.toContain('isn’t ready');
    const asked = TestBed.createComponent(SdNotifyComponent);
    asked.componentRef.setInput('asked', true);
    asked.detectChanges();
    expect(asked.nativeElement.textContent).toContain('isn’t ready for Firefox yet');
  });

  it('saves an address, and every other form on the page knows', async () => {
    await submit(' ann@example.com ');
    expect(send.calls.allArgs()).toEqual([['ann@example.com']]);
    expect(note()).toContain('Thanks!');
    const other = TestBed.createComponent(SdNotifyComponent);
    other.detectChanges();
    expect(other.nativeElement.textContent).toContain('Thanks!');
    expect(other.nativeElement.querySelector('form')).toBeNull();
  });

  it('says what is wrong, and lets it be tried again', async () => {
    await submit('');
    expect(note()).toContain('first');
    await submit('ann@example');
    expect(note()).toContain('doesn’t look like');
    expect(send).not.toHaveBeenCalled();
    send.and.resolveTo('failed');
    await submit('ann@example.com');
    expect(note()).toContain('didn’t save');
    expect(page.querySelector('input')!.value).toBe('ann@example.com');
    send.and.resolveTo('sent');
    await submit('ann@example.com');
    expect(note()).toContain('Thanks!');
  });
});

describe('isEmail', () => {
  it('takes an address the service takes', () => {
    expect(isEmail('ann+x@mail.example.com')).toBeTrue();
    for (const bad of ['', 'ann', 'ann@example', 'a@b.co, c@d.co', `${'x'.repeat(250)}@a.io`]) {
      expect(isEmail(bad)).withContext(bad).toBeFalse();
    }
  });
});
