import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WrapperTestPageComponent } from './wrapper-test-page.component';

describe('WrapperTestPageComponent', () => {
  let component: WrapperTestPageComponent;
  let fixture: ComponentFixture<WrapperTestPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WrapperTestPageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WrapperTestPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
