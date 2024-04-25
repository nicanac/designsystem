import { FallbackImageDirective } from './fallback-image.directive';
import { TestBed } from '@angular/core/testing';
import { Component,ElementRef,ViewChild } from '@angular/core';
import { ComponentFixture } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { By } from '@angular/platform-browser';
 
@Component({
  template: `
    <img infFallbackImage
      [src]="'assets/images/infrabel-worker.jpg'"
      [default]="default"
      [size]="size"
      class="image"
    />

    <img infFallbackImage
      src="'assets/images/invalid url'"
      [default]="default"
      [size]="size"
      class="image"
    />

    <img infFallbackImage
      [src]="'assets/images/infrabel-worker.jpg'"
      [default]="'invalid default url'"
      [size]="size"
      class="image"
    />
  `,
 
  imports: [FallbackImageDirective,CommonModule],
  standalone: true,
})
export class TestComponent {
  @ViewChild('im') im: ElementRef;
  default = 'assets/images/infrabel-worker.jpg';
  size = 'S';
}
 
fdescribe('Testomponent with FallbackImageDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [FallbackImageDirective, TestComponent],
    }).compileComponents();
 
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

  });
 
  it('should create testComponent', () => {
    console.log('test', fixture.debugElement.nativeElement.outerHTML);
    expect(component).toBeTruthy();
  });

  it('should should have a src of assets/images/infrabel-worker.jpg', () => {
    console.log('test', fixture.debugElement.nativeElement.outerHTML);
    const sourcelist  = fixture.debugElement.queryAll(By.css('img'));
    const source = sourcelist[1].nativeElement.src;

    
    expect(source).toBe('assets/images/infrabel-worker.jpg');
  });

});