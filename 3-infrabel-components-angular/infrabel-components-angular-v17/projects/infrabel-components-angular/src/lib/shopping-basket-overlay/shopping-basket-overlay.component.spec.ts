import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShoppingBasketOverlayComponent } from './shopping-basket-overlay.component';

describe('ShoppingBasketOverlayComponent', () => {
  let component: ShoppingBasketOverlayComponent;
  let fixture: ComponentFixture<ShoppingBasketOverlayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShoppingBasketOverlayComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ShoppingBasketOverlayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
