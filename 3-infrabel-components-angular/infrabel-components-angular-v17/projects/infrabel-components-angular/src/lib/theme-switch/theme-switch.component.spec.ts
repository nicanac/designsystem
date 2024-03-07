import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThemeSwitchComponent } from './theme-switch.component';

describe('ThemeSwitchComponent', () => {
  let component: ThemeSwitchComponent;
  let fixture: ComponentFixture<ThemeSwitchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThemeSwitchComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ThemeSwitchComponent);
    component = fixture.componentInstance;
    // @ts-ignore
    component.document = document;
    fixture.detectChanges();
    component.ngOnInit();
    fixture.detectChanges();
  });
  // not working when OS has a mode preference
  // it('should have default theme', () => {
  //   expect(component.stylesheet.href).toContain('light');
  // });
  it('should create a stylesheet tag', async () => {
    fixture.whenStable();
    fixture.whenRenderingDone();
    fixture.detectChanges();
    // @ts-ignore
    expect(component.document.getElementById('style-mode')).toBeTruthy();
  });

  it('should switch theme', async () => {
    component.theme = 'dark';
    await fixture.whenStable();
    await fixture.whenRenderingDone();
    fixture.detectChanges();
    // @ts-ignore
    expect(window.localStorage.getItem('inf-theme')).toBe('dark');
    // @ts-ignore
    expect(component.stylesheet.href).toContain('dark');
  });
});

