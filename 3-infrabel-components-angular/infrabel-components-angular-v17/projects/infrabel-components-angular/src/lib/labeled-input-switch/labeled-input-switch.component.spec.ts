import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LabeledInputSwitchComponent } from './labeled-input-switch.component';

describe('LabeledInputSwitchComponent', () => {
  let component: LabeledInputSwitchComponent;
  let fixture: ComponentFixture<LabeledInputSwitchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabeledInputSwitchComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LabeledInputSwitchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
