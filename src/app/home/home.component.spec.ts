import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HomeComponent } from './home.component';
import { PROJECTS, ROLES } from './home-content';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should list every project and role', () => {
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelectorAll('.jd-project').length).toBe(PROJECTS.length);
    expect(page.querySelectorAll('.jd-role').length).toBe(ROLES.length);
  });

  it('should link the nav to each section', () => {
    const page = fixture.nativeElement as HTMLElement;
    for (const id of ['projects', 'work', 'about', 'hello']) {
      expect(page.querySelector(`#${id}`)).withContext(id).not.toBeNull();
    }
  });
});
