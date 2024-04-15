import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgressBarDemo } from './progress-bar.component';

describe('InputTextComponent', () => {
  let component: ProgressBarDemo;
  let fixture: ComponentFixture<ProgressBarDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgressBarDemo]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProgressBarDemo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
