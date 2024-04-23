import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThemeSwitchComponent } from './theme-switch.component';
import { ChangeDetectorRef } from '@angular/core';
import { StorageKey } from '../storage-key.enum';
export async function runOnPushChangeDetection<T>(cf: ComponentFixture<T>) {
  const cd = cf.debugElement.injector.get<ChangeDetectorRef>(
    // tslint:disable-next-line:no-any
    ChangeDetectorRef as any,
  );
  cd.markForCheck();
  cd.detectChanges();
  await cf.whenStable();
  await cf.whenRenderingDone();
}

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
    await runOnPushChangeDetection(fixture);
    component.ngOnInit();
    await runOnPushChangeDetection(fixture);
  });

  it('should create a stylesheet tag', async () => {
    // @ts-ignore
    expect(component.document.getElementById('style-mode')).toBeTruthy();
  });

  it('should switch theme', async () => {
    component.theme = 'dark';
    await runOnPushChangeDetection(fixture);
    // @ts-ignore
    expect(window.localStorage.getItem(StorageKey.THEME)).toBe('dark');
    // @ts-ignore
    expect(component.stylesheet.href).toContain('dark');
  });
});

