import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputSwitchLabeledComponent } from './input-switch-labeled.component';

describe('InputSwitchLabeledComponent', () => {
  let component: InputSwitchLabeledComponent;
  let fixture: ComponentFixture<InputSwitchLabeledComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputSwitchLabeledComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InputSwitchLabeledComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

