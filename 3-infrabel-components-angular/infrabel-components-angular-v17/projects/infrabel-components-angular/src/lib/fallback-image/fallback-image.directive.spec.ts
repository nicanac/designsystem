import { FallbackImageDirective } from './fallback-image.directive';
import { TestBed } from '@angular/core/testing';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { ComponentFixture } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { By } from '@angular/platform-browser';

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
      [size]="size"
      class="image"
    />
  `,

  imports: [FallbackImageDirective, CommonModule],
  standalone: true,
})
export class TestComponent {
  @ViewChild('im') im: ElementRef;
  default = 'defaultImg.jpg';
  size = 'S';
}

fdescribe('Testomponent with FallbackImageDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FallbackImageDirective, TestComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create testComponent', () => {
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


  it('should have an image size of M', () => {
    const secondImg = fixture.debugElement.queryAll(By.css('img'))[2]
      .nativeElement;

    secondImg.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    secondImg.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(TestComponent.size).toContain('M');
  });



  // localHost in the url for the cong;
  // dispatch event two times weird.
  // load the right img when toggle mode.
});
