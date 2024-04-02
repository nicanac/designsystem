import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShoppingBasketDropdownComponent } from './shopping-basket-dropdown.component';

describe('ShoppingBasketDropdownComponent', () => {
  let component: ShoppingBasketDropdownComponent;
  let fixture: ComponentFixture<ShoppingBasketDropdownComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShoppingBasketDropdownComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ShoppingBasketDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
