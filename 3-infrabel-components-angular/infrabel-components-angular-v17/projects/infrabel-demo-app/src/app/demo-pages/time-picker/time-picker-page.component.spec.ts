import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimePickerPageComponent } from './time-picker-page.component';

describe('TimePickerComponent', () => {
  let component: TimePickerPageComponent;
  let fixture: ComponentFixture<TimePickerPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimePickerPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TimePickerPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

