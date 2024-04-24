import { FallbackImageDirective } from './fallback-image.directive';
import { TestBed } from '@angular/core/testing';
import { DOCUMENT } from '@angular/common';
import { Component,DebugElement } from '@angular/core';
import { ComponentFixture } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
@Component({
  template: ` 
  <img infFallbackImage src="" />
  <img infFallbackImage src="" default="" />
  <img infFallbackImage src="assets/images/infrabel-worker.jpg"  default=""/>
  <img infFallbackImage src="" default="assets/images/infrabel-worker.jpg" />
  <img infFallbackImage src="invalid image" default="invalid image">
    `,
    
  standalone: true,
  imports: [FallbackImageDirective]
})
export class TestComponent {}


fdescribe('FallbackImageDirective', () => {

  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;
  let imgs: DebugElement[]; // the three elements w/ the directive


  beforeEach(() => {
    fixture = TestBed.configureTestingModule({
      imports: [FallbackImageDirective, TestComponent],
    }).createComponent(TestComponent);
  
    fixture.detectChanges(); // initial binding

    imgs = fixture.debugElement.queryAll(By.directive(FallbackImageDirective));

  });

  it('should have 5 images with the directive', () => {
    expect(imgs.length).toBe(5);
  });
});
