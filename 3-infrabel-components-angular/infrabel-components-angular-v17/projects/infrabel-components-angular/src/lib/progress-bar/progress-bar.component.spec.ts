import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProgressBarModule } from 'primeng/progressbar';
import { ProgressBarComponent } from './progress-bar.component';
import { Component } from '@angular/core';

/*
@Component({
  template: `
    <div>
    <p-progressBar [value]="value"></p-progressBar>
    <p>Loading in progress</p>
    </div>
  `,
  standalone: true,
  imports: [ProgressBarModule],
})
class TestComponent {}

describe('ProgressBarComponent', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgressBarComponent, TestComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);

  it('should create a test component instance', () => {
    expect(component).toBeTruthy();
    expect(fqs('p-progressBar')).toBeTruthy();
    expect(fqs('value')).toBe('50');
    expect(fqs('p').innerText).toBe('Loading in progress');
  });
});
*/

describe('ProgressBarComponent', () => {
  let component: ProgressBarComponent;
  let fixture: ComponentFixture<ProgressBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgressBarComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProgressBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);

  it('should create a test component instance', () => {
    expect(component).toBeTruthy();
    expect(fqs('p-progressBar')).toBeTruthy();
    expect(fqs('value')).toBe('50');
    expect(fqs('p').innerText).toBe('Loading in progress');
  });
});