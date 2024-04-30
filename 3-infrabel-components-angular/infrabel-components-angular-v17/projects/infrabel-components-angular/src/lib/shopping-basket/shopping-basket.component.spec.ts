import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { By } from '@angular/platform-browser';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { ShoppingBasketComponent } from './shopping-basket.component';

describe('ShoppingBasketComponent', () => {
  let component: ShoppingBasketComponent;
  let fixture: ComponentFixture<ShoppingBasketComponent>;

  beforeEach(async () => {
    const routes: Routes = [
      {
        path: 'dummy',
        title: 'Dummy',
        redirectTo: 'fake-url',
      },
    ];

    await TestBed.configureTestingModule({
      imports: [
        CommonModule,
        NoopAnimationsModule,
        FormsModule,
        TranslateModule.forRoot(),
        RouterModule.forRoot(routes),
        OverlayPanelModule,
        ShoppingBasketComponent,
      ],
      providers: [TranslateService],
    }).compileComponents();

    fixture = TestBed.createComponent(ShoppingBasketComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Should have a shopping basket empty text when no items', () => {
    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const divElement = fixture.debugElement.query(
      By.css('.p-overlaypanel-content'),
    );

    expect(
      divElement.nativeElement.innerText.includes(
        'infrabel.shoppingBasket.empty',
      ),
    ).toBe(true);
  });

  it('Should have a shopping basket text when item', () => {
    component.checkoutUrl = '/test';
    component.items = [
      {
        id: 'item',
        title: 'item',
        description: 'item',
        maxNumberOfItems: 0,
        numberOfItems: 0,
      },
    ];

    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const divElement = fixture.debugElement.query(
      By.css('.p-overlaypanel-content'),
    );

    expect(
      divElement.nativeElement.innerText.includes('infrabel.shoppingBasket'),
    ).toBe(true);
  });

  it('Should have a items list when items', () => {
    component.checkoutUrl = '/test';
    component.items = [
      {
        id: 'item1',
        title: 'item1',
        description: 'item1',
        maxNumberOfItems: 0,
        numberOfItems: 0,
      },
      {
        id: 'item2',
        title: 'item2',
        description: 'item2',
        maxNumberOfItems: 0,
        numberOfItems: 0,
      },
    ];

    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const ulElement = fixture.debugElement.query(By.css('ul'));

    expect(ulElement).toBeTruthy();

    const liElements = fixture.debugElement.queryAll(By.css('li'));

    expect(liElements.length).toEqual(2);

    liElements.forEach((liElement) => {
      expect(liElement).toBeTruthy();
    });
  });

  it('should emit onDeleteItem and onEmitChange events', () => {
    component.checkoutUrl = '/test';
    const items = [
      {
        id: 'item1',
        title: 'item1',
        description: 'item1',
        maxNumberOfItems: 0,
        numberOfItems: 0,
      },
      {
        id: 'item2',
        title: 'item2',
        description: 'item2',
        maxNumberOfItems: 0,
        numberOfItems: 0,
      },
    ];

    component.items = JSON.parse(JSON.stringify(items));

    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const emitOnDeleteItemSpy = jest.spyOn(component.onDeleteItem, 'emit');
    const emitItemsChangeSpy = jest.spyOn(component.itemsChange, 'emit');

    const mockEvent = {
      originalEvent: new Event('test'),
      value: 0,
      formattedValue: 0,
    };

    component.changeNumberOfItems(mockEvent, 'item1');

    expect(emitOnDeleteItemSpy).toHaveBeenCalledWith('item1');
    expect(emitItemsChangeSpy).toHaveBeenCalledWith([items[1]]);
  });

  it('should emit onRemoveItem and onEmitChange events', () => {
    component.checkoutUrl = '/test';
    const items = [
      {
        id: 'item1',
        title: 'item1',
        description: 'item1',
        maxNumberOfItems: 0,
        numberOfItems: 0,
      },
      {
        id: 'item2',
        title: 'item2',
        description: 'item2',
        maxNumberOfItems: 0,
        numberOfItems: 0,
      },
    ];

    component.items = JSON.parse(JSON.stringify(items));
    items[0].numberOfItems = 2;

    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const emitOnRemoveItemSpy = jest.spyOn(component.onRemoveItem, 'emit');
    const emitItemsChangeSpy = jest.spyOn(component.itemsChange, 'emit');

    const mockEvent = {
      originalEvent: new Event('test'),
      value: 2,
      formattedValue: 2,
    };

    component.changeNumberOfItems(mockEvent, 'item1');

    expect(emitOnRemoveItemSpy).toHaveBeenCalledWith('item1');
    expect(emitItemsChangeSpy).toHaveBeenCalledWith(items);
  });

  it('should emit onAddItem and onEmitChange events with number items greater than max number items', () => {
    component.checkoutUrl = '/test';
    const items = [
      {
        id: 'item1',
        title: 'item1',
        description: 'item1',
        maxNumberOfItems: 2,
        numberOfItems: 3,
      },
    ];

    component.items = JSON.parse(JSON.stringify(items));

    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const emitOnAddItemSpy = jest.spyOn(component.onAddItem, 'emit');
    const emitItemsChangeSpy = jest.spyOn(component.itemsChange, 'emit');

    const mockEvent = {
      originalEvent: new Event('test'),
      value: 2,
      formattedValue: 1,
    };

    component.changeNumberOfItems(mockEvent, 'item1');

    expect(emitOnAddItemSpy).toHaveBeenCalledWith('item1');
    expect(emitItemsChangeSpy).toHaveBeenCalledWith(items);
  });

  it('should emit onAddItem and onEmitChange events with number items less than max number items', () => {
    component.checkoutUrl = '/test';
    const items = [
      {
        id: 'item1',
        title: 'item1',
        description: 'item1',
        maxNumberOfItems: 3,
        numberOfItems: 1,
      },
    ];

    component.items = JSON.parse(JSON.stringify(items));
    items[0].numberOfItems = 2;

    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const emitOnAddItemSpy = jest.spyOn(component.onAddItem, 'emit');
    const emitItemsChangeSpy = jest.spyOn(component.itemsChange, 'emit');

    const mockEvent = {
      originalEvent: new Event('test'),
      value: 2,
      formattedValue: 1,
    };

    component.changeNumberOfItems(mockEvent, 'item1');

    expect(emitOnAddItemSpy).toHaveBeenCalledWith('item1');
    expect(emitItemsChangeSpy).toHaveBeenCalledWith(items);
  });

  it('should emit onAddItem and onEmitChange events on items unchanged', () => {
    component.checkoutUrl = '/test';
    const items = [
      {
        id: 'item1',
        title: 'item1',
        description: 'item1',
        maxNumberOfItems: 3,
        numberOfItems: 1,
      },
    ];

    component.items = JSON.parse(JSON.stringify(items));

    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const emitOnAddItemSpy = jest.spyOn(component.onAddItem, 'emit');
    const emitItemsChangeSpy = jest.spyOn(component.itemsChange, 'emit');

    const mockEvent = {
      originalEvent: new Event('test'),
      value: 2,
      formattedValue: 1,
    };

    component.changeNumberOfItems(mockEvent, 'item2');

    expect(emitOnAddItemSpy).toHaveBeenCalledWith('item2');
    expect(emitItemsChangeSpy).toHaveBeenCalledWith(items);
  });
});
