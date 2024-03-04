import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimePickerWrapperComponent } from './time-picker-wrapper.component';

describe('TimePickerWrapperComponent', () => {
  let component: TimePickerWrapperComponent;
  let fixture: ComponentFixture<TimePickerWrapperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimePickerWrapperComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TimePickerWrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
