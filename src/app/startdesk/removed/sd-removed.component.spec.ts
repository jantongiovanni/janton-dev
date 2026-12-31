import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RemovedAnswerSender, SendResult, describeSender, postAnswer, versionFrom } from './removed-answer';
import { SdRemovedComponent } from './sd-removed.component';

describe('SdRemovedComponent', () => {
  let fixture: ComponentFixture<SdRemovedComponent>;
  let send: jasmine.Spy<(message: string, about: string) => Promise<SendResult>>;
  let page: HTMLElement;

  async function settle(): Promise<void> {
    await fixture.whenStable();
    fixture.detectChanges();
  }

  async function tap(text: string): Promise<void> {
    Array.from(page.querySelectorAll('button')).find((button) => button.textContent?.trim() === text)!.click();
    fixture.detectChanges();
    await settle();
  }

  async function write(text: string): Promise<void> {
    page.querySelector('textarea')!.value = text;
    await tap('Send');
  }

  beforeEach(() => {
    send = jasmine.createSpy('send').and.resolveTo('sent');
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: RemovedAnswerSender, useValue: { send } }],
    });
    fixture = TestBed.createComponent(SdRemovedComponent);
    page = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('sends nothing by itself', () => {
    expect(send).not.toHaveBeenCalled();
    expect(page.querySelector('textarea')).toBeNull();
  });

  it('sends a tapped answer once, then offers to add words', async () => {
    await tap('Too complicated');
    await tap('Too slow or buggy');
    expect(send.calls.allArgs().map(([message]) => message)).toEqual(['Removed StartDesk: Too complicated']);

    await write('  Too many menus ');
    expect(send.calls.mostRecent().args[0]).toBe(
      'More on “Too complicated”, from someone who removed StartDesk:\n\nToo many menus',
    );
    expect(page.querySelector('textarea')).toBeNull();
    expect(page.querySelector('[role=status]')!.textContent).toContain('Thank you');
  });

  it('sends Something else only with its words', async () => {
    await tap('Something else');
    await write(' ');
    expect(send).not.toHaveBeenCalled();
    await write('It hid my bookmarks bar');
    expect(send.calls.allArgs().map(([message]) => message)).toEqual([
      'Removed StartDesk: Something else\n\nIt hid my bookmarks bar',
    ]);
  });

  it('says when an answer did not go out, and lets it be tapped again', async () => {
    send.and.resolveTo('failed');
    await tap('Just trying it out');
    expect(page.querySelector('[role=status]')!.textContent).toContain('didn’t send');
    send.and.resolveTo('sent');
    await tap('Just trying it out');
    expect(send).toHaveBeenCalledTimes(2);
    expect(page.querySelector('textarea')).not.toBeNull();
  });
});

describe('removed answers', () => {
  it('reads a version from the address, and nothing else', () => {
    expect(versionFrom('#v=1.0.0')).toBe('1.0.0');
    expect(versionFrom('')).toBeNull();
    expect(versionFrom('#v=<b>1.0</b>')).toBeNull();
  });

  it('describes the sender like the Feedback page does', () => {
    const edge = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0';
    expect(describeSender('1.0.0', edge)).toBe('StartDesk 1.0.0, Edge 143 on Windows');
    expect(describeSender(null, '')).toBe('StartDesk, Unknown browser');
  });

  it('posts what the feedback service takes, and believes only its own yes', async () => {
    const answer = (body: string, status = 200) =>
      jasmine.createSpy('fetch').and.resolveTo(new Response(body, { status }));
    const ok = answer('{"sent":true}');
    expect(await postAnswer('Hi', 'StartDesk 1.0.0', ok)).toBe('sent');
    const [url, init] = ok.calls.mostRecent().args;
    expect(url).toBe('/api/feedback');
    expect(init.keepalive).toBeTrue();
    expect(JSON.parse(init.body)).toEqual({ kind: 'feedback', message: 'Hi', about: 'StartDesk 1.0.0' });
    expect(await postAnswer('Hi', '', answer('{"sent":false}', 429))).toBe('busy');
    expect(await postAnswer('Hi', '', answer('{"sent":false}', 502))).toBe('failed');
    expect(await postAnswer('Hi', '', answer('<!doctype html>'))).toBe('failed');
  });
});
