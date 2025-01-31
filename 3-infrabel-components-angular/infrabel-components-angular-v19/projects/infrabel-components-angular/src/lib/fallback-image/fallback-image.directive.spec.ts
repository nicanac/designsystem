import { FallbackImageDirective } from './fallback-image.directive';
import { TestBed } from '@angular/core/testing';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { ComponentFixture } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';
import { ThemeSwitchService } from '../theme-switch/theme-switch.service';

@Component({
  template: `
    <img
      infFallbackImage
      src="'exisitingImg.jpg'"
      [default]="default"
      [size]="size"
      class="image"
    />

    <img
      infFallbackImage
      src="notexistingImg.jpg"
      [default]="default"
      [size]="'M'"
      class="image"
    />

    <img
      infFallbackImage
      src="notexistingImg.jpg"
      [default]="'notexistingImg.jpg'"
      size="M"
      class="image"
    />
  `,

  imports: [FallbackImageDirective, CommonModule],
  standalone: true,
})
export class TestFBImgComponent {
  @ViewChild('im') im: ElementRef;
  default = 'defaultImg.jpg';
  size = 'S';
}

describe('TestFBImgComponent with FallbackImageDirective', () => {
  let fixture: ComponentFixture<TestFBImgComponent>;
  let component: TestFBImgComponent;
  let mockThemeSwitchService: jest.Mocked<ThemeSwitchService>;

  beforeEach(async () => {
    mockThemeSwitchService = {
      theme$: of('light'),
      setTheme: jest.fn(),
      prevTheme: null,
      setStylesheet: jest.fn(),
    } as unknown as jest.Mocked<ThemeSwitchService>;
    await TestBed.configureTestingModule({
      imports: [FallbackImageDirective, TestFBImgComponent],
      providers: [
        { provide: ThemeSwitchService, useValue: mockThemeSwitchService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TestFBImgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    jest.clearAllMocks(); // Clear all mocks to ensure no interference between tests
    fixture.destroy(); // Ensure the fixture is properly destroyed
  });

  it('should create TestFBImgComponent', () => {
    expect(component).toBeTruthy();
  });

  //
  it('should have the original valid URL in src attibrute', () => {
    fixture.detectChanges();

    const firstImge = fixture.debugElement.queryAll(By.css('img'))[0]
      .nativeElement;

    const expectedUrl = 'exisitingImg.jpg';
    expect(firstImge.src).toContain(expectedUrl);
  });

  it('should fallback to default image for invalid original URL', () => {
    const secondImg = fixture.debugElement.queryAll(By.css('img'))[1]
      .nativeElement;

    secondImg.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(secondImg.src).toContain(component.default);
  });

  it('should fallback to default image for invalid URL and invalid default', () => {
    const thirdImg = fixture.debugElement.queryAll(By.css('img'))[2]
      .nativeElement;

    thirdImg.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    thirdImg.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(thirdImg.src).toContain('Image');
  });

  it('???should fallback to default image for invalid URL and invalid default', () => {
    const thirdImg = fixture.debugElement.queryAll(By.css('img'))[2]
      .nativeElement;

    thirdImg.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    thirdImg.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(thirdImg.src).toContain('Image');
  });
});

