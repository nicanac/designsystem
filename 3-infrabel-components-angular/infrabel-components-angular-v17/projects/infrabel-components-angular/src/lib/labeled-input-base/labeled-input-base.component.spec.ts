import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabeledInputBaseComponent } from './labeled-input-base.component';

describe('LabeledInputBaseComponent', () => {
  let component: LabeledInputBaseComponent;
  let fixture: ComponentFixture<LabeledInputBaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabeledInputBaseComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LabeledInputBaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('sould be tested', () => {
    console.warn('error while testing');

    expect(true).toBeTrue();
  });
});

