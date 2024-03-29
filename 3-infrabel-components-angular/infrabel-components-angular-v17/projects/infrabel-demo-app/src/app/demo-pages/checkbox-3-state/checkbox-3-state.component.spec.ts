import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Checkbox3StateComponent } from './checkbox-3-state.component';

describe('Checkbox3StateComponent', () => {
  let component: Checkbox3StateComponent;
  let fixture: ComponentFixture<Checkbox3StateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Checkbox3StateComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Checkbox3StateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

