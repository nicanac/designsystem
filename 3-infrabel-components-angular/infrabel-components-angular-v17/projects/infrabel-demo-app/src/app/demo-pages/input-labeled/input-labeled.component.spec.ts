import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputLabeledComponent } from './input-labeled.component';

describe('InputLabeledComponent', () => {
  let component: InputLabeledComponent;
  let fixture: ComponentFixture<InputLabeledComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputLabeledComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InputLabeledComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

