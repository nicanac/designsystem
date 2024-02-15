import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WrappedInputSwitchComponent } from './wrapped-input-switch.component';

describe('WrappedInputSwitchComponent', () => {
  let component: WrappedInputSwitchComponent;
  let fixture: ComponentFixture<WrappedInputSwitchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WrappedInputSwitchComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(WrappedInputSwitchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
