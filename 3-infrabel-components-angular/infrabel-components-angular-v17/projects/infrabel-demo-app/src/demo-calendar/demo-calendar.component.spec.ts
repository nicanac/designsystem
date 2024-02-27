import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemoCalendarComponent } from './demo-calendar.component';

describe('DemoCalendarComponent', () => {
  let component: DemoCalendarComponent;
  let fixture: ComponentFixture<DemoCalendarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemoCalendarComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DemoCalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
