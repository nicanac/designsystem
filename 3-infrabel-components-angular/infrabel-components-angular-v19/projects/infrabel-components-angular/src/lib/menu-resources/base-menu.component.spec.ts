import { BaseMenuComponent } from './base-menu.component';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MenuState } from './menu-state';
import { BehaviorSubject } from 'rxjs';
import { LinkComponent } from '../link/link.component';
import { Button } from 'primeng/button';
import { NgClass, NgTemplateOutlet } from '@angular/common';
import {
  HideMenuEvent,
  InfMenuItem,
  KeydownEvent,
  ShowMenuEvent,
  ToggleItemEvent,
} from './models';
import { Component } from '@angular/core';

describe('BaseMenuComponent', () => {
  let component: BaseMenuComponent;
  let fixture: ComponentFixture<BaseMenuComponent>;
  let menuStateStub: Partial<MenuState>;

  beforeEach(async () => {
    menuStateStub = {
      toggle$: new BehaviorSubject(null),
      processItems: (items: any[]) => items.map((item) => ({ ...item })),
    };

    await TestBed.configureTestingModule({
      imports: [LinkComponent, Button, NgClass, NgTemplateOutlet],
      providers: [{ provide: MenuState, useValue: menuStateStub }],
    }).compileComponents();

    fixture = TestBed.createComponent(BaseMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    jest.clearAllMocks(); // Clear all mocks to ensure no interference between tests
    fixture.destroy(); // Ensure the fixture is properly destroyed
  });
  it('should create BaseMenuComponent', () => {
    expect(component).toBeTruthy();
  });

  describe('toggleMenuItem method', () => {
    it('should handle and "hideItem" when "event" is provided, "item" is undefined', () => {
      // Arrange
      const event = new Event('click');
      const toggleItemEvent: ToggleItemEvent = { event, item: undefined };
      const spyToggleExpanded = jest
        .spyOn(component as any, 'toggleExpanded')
        .mockReturnValue([]);
      const spyHideItem = jest.spyOn(component, 'hideItem');
      const spyShowItem = jest.spyOn(component, 'showItem');

      // Act
      component.toggleMenuItem(toggleItemEvent);

      // Assert
      expect(spyToggleExpanded).toHaveBeenCalled();
      expect(spyHideItem).toHaveBeenCalledWith({ event, item: undefined });
      expect(spyShowItem).not.toHaveBeenCalled();
    });

    it('should handle and "hideItem" when "event" is provided, "item" is null', () => {
      // Arrange
      const event = new Event('click');
      const toggleItemEvent: ToggleItemEvent = { event, item: null };
      const spyToggleExpanded = jest.spyOn(component as any, 'toggleExpanded');
      const spyHideItem = jest.spyOn(component, 'hideItem');
      const spyShowItem = jest.spyOn(component, 'showItem');

      // Act
      component.toggleMenuItem(toggleItemEvent);

      // Assert
      expect(spyToggleExpanded).toHaveBeenCalled();
      expect(spyHideItem).toHaveBeenCalledWith({ event, item: null });
      expect(spyShowItem).not.toHaveBeenCalled();
    });

    it('should handle and "showItem" when "item" is collapsed ,"event" is undefined', () => {
      // Arrange
      const item: InfMenuItem = {
        id: '1',
        label: 'Item 1',
        expanded: false,
        items: [{}],
      };
      const toggleItemEvent: ToggleItemEvent = { event: undefined, item };
      const spyToggleExpanded = jest
        .spyOn(component as any, 'toggleExpanded')
        .mockReturnValue([]);
      const spyHideItem = jest.spyOn(component, 'hideItem');
      const spyShowItem = jest.spyOn(component, 'showItem');

      // Act
      component.toggleMenuItem(toggleItemEvent);

      // Assert
      expect(spyToggleExpanded).toHaveBeenCalled();
      expect(spyHideItem).not.toHaveBeenCalled();
      expect(spyShowItem).toHaveBeenCalledWith({ event: undefined, item });
    });

    it('should handle and "showItem" when "item" is collapsed, "event" is null', () => {
      // Arrange
      const item: InfMenuItem = {
        id: '1',
        label: 'Item 1',
        expanded: false,
        items: [{}],
      };
      const toggleItemEvent: ToggleItemEvent = { event: null, item };
      const spyToggleExpanded = jest
        .spyOn(component as any, 'toggleExpanded')
        .mockReturnValue([]);
      const spyHideItem = jest.spyOn(component, 'hideItem');
      const spyShowItem = jest.spyOn(component, 'showItem');

      // Act
      component.toggleMenuItem(toggleItemEvent);

      // Assert
      expect(spyToggleExpanded).toHaveBeenCalled();
      expect(spyHideItem).not.toHaveBeenCalled();
      expect(spyShowItem).toHaveBeenCalledWith({ event: null, item });
    });
    it('should handle and "hideItem" when both "event" and "item" are undefined', () => {
      // Arrange
      const toggleItemEvent: ToggleItemEvent = {
        event: undefined,
        item: undefined,
      };
      const spyToggleExpanded = jest
        .spyOn(component as any, 'toggleExpanded')
        .mockReturnValue([]);
      const spyHideItem = jest.spyOn(component, 'hideItem');
      const spyShowItem = jest.spyOn(component, 'showItem');

      // Act
      component.toggleMenuItem(toggleItemEvent);

      // Assert
      expect(spyToggleExpanded).toHaveBeenCalled();
      expect(spyHideItem).toHaveBeenCalledWith({
        event: undefined,
        item: undefined,
      });
      expect(spyShowItem).not.toHaveBeenCalled();
    });

    it('should not proceed at all when "item.disabled" is true', () => {
      // Arrange
      const item: InfMenuItem = { disabled: true };
      const event = new Event('click');
      const toggleItemEvent: ToggleItemEvent = { event, item };
      const spyToggleExpanded = jest
        .spyOn(component as any, 'toggleExpanded')
        .mockReturnValue([]);
      const spyHideItem = jest.spyOn(component, 'hideItem');
      const spyShowItem = jest.spyOn(component, 'showItem');

      // Act
      component.toggleMenuItem(toggleItemEvent);

      // Assert
      expect(spyToggleExpanded).not.toHaveBeenCalled();
      expect(spyHideItem).not.toHaveBeenCalled();
      expect(spyShowItem).not.toHaveBeenCalled();
    });
    it('should proceed and "hideItem" when "item.disabled" is false', () => {
      // Arrange
      const item: InfMenuItem = { disabled: false };
      const event = new Event('click');
      const toggleItemEvent: ToggleItemEvent = { event, item };
      const spyToggleExpanded = jest
        .spyOn(component as any, 'toggleExpanded')
        .mockReturnValue([]);
      const spyHideItem = jest.spyOn(component, 'hideItem');
      const spyShowItem = jest.spyOn(component, 'showItem');

      // Act
      component.toggleMenuItem(toggleItemEvent);

      // Assert
      expect(spyToggleExpanded).toHaveBeenCalled();
      expect(spyHideItem).toHaveBeenCalled();
      expect(spyShowItem).not.toHaveBeenCalled();
    });

    it('should handle and "showItem" when "item.id, item.items" are provided and "item.expanded" is false', () => {
      // Arrange
      const item: InfMenuItem = {
        id: '1',
        label: 'Item 1',
        expanded: false,
        items: [{}],
      };
      const event = new Event('click');
      const toggleItemEvent: ToggleItemEvent = { event, item };
      const spyToggleExpanded = jest
        .spyOn(component as any, 'toggleExpanded')
        .mockReturnValue([]);
      const spyHideItem = jest.spyOn(component, 'hideItem');
      const spyShowItem = jest.spyOn(component, 'showItem');

      // Act
      component.toggleMenuItem(toggleItemEvent);

      // Assert
      expect(spyToggleExpanded).toHaveBeenCalled();
      expect(spyHideItem).not.toHaveBeenCalledWith({ event, item });
      expect(spyShowItem).toHaveBeenCalled();
    });

    it('should handle and "hideItem" when "item.id, item.items" are provided and "item.expanded" is true', () => {
      // Arrange
      const item: InfMenuItem = {
        id: '1',
        label: 'Item 1',
        expanded: true,
        items: [{}],
      };
      const event = new Event('click');
      const toggleItemEvent: ToggleItemEvent = { event, item };
      const spyToggleExpanded = jest
        .spyOn(component as any, 'toggleExpanded')
        .mockReturnValue([]);
      const spyHideItem = jest.spyOn(component, 'hideItem');
      const spyShowItem = jest.spyOn(component, 'showItem');

      // Act
      component.toggleMenuItem(toggleItemEvent);

      // Assert
      expect(spyToggleExpanded).toHaveBeenCalled();
      expect(spyHideItem).toHaveBeenCalledWith({ event, item });
      expect(spyShowItem).not.toHaveBeenCalled();
    });

    it('should handle and "hideItem" when just "item.items" is not provided and "item.expanded" is false', () => {
      // Arrange
      const item: InfMenuItem = { id: '1', expanded: false };
      const event = new Event('click');
      const toggleItemEvent: ToggleItemEvent = { event, item };
      const spyToggleExpanded = jest
        .spyOn(component as any, 'toggleExpanded')
        .mockReturnValue([]);
      const spyHideItem = jest.spyOn(component, 'hideItem');
      const spyShowItem = jest.spyOn(component, 'showItem');

      // Act
      component.toggleMenuItem(toggleItemEvent);

      // Assert
      expect(spyToggleExpanded).toHaveBeenCalled();
      expect(spyHideItem).toHaveBeenCalledWith({ event, item });
      expect(spyShowItem).not.toHaveBeenCalled();
    });

    it('should handle and "hideItem" when just "item.id" is provided and "item.expanded" is false', () => {
      // Arrange
      const item: InfMenuItem = { expanded: false, items: [{}] };
      const event = new Event('click');
      const toggleItemEvent: ToggleItemEvent = { event, item };
      const spyToggleExpanded = jest
        .spyOn(component as any, 'toggleExpanded')
        .mockReturnValue([]);
      const spyHideItem = jest.spyOn(component, 'hideItem');
      const spyShowItem = jest.spyOn(component, 'showItem');

      // Act
      component.toggleMenuItem(toggleItemEvent);

      // Assert
      expect(spyToggleExpanded).toHaveBeenCalled();
      expect(spyHideItem).toHaveBeenCalledWith({ event, item });
      expect(spyShowItem).not.toHaveBeenCalled();
    });

    it('should handle and "hideItem" when "item.id, item.items" are undefined and "item.expanded" is false', () => {
      // Arrange
      const item: InfMenuItem = {
        id: undefined,
        label: 'Item 1',
        expanded: false,
        items: undefined,
      };
      const event = new Event('click');
      const toggleItemEvent: ToggleItemEvent = { event, item };
      const spyToggleExpanded = jest
        .spyOn(component as any, 'toggleExpanded')
        .mockReturnValue([]);
      const spyHideItem = jest.spyOn(component, 'hideItem');
      const spyShowItem = jest.spyOn(component, 'showItem');

      // Act
      component.toggleMenuItem(toggleItemEvent);

      // Assert
      expect(spyToggleExpanded).toHaveBeenCalled();
      expect(spyHideItem).toHaveBeenCalledWith({ event, item });
      expect(spyShowItem).not.toHaveBeenCalled();
    });

    it('should handle and "hideItem" when "item.id and item.items" are null and "item.expanded" is false', () => {
      // Assert
      const item: InfMenuItem = {
        id: null,
        label: 'Item 1',
        expanded: false,
        items: null,
      };
      const event = new Event('click');
      const toggleItemEvent: ToggleItemEvent = { event, item };
      const spyToggleExpanded = jest.spyOn(component as any, 'toggleExpanded');
      const spyHideItem = jest.spyOn(component, 'hideItem');
      const spyShowItem = jest.spyOn(component, 'showItem');

      // Act
      component.toggleMenuItem(toggleItemEvent);

      // Assert
      expect(spyToggleExpanded).toHaveBeenCalled();
      expect(spyHideItem).toHaveBeenCalledWith({ event, item });
      expect(spyShowItem).not.toHaveBeenCalled();
    });
  });

  describe('showItem method', () => {
    it('should emit "onShowItem" with event when "event and item" are provided', () => {
      // Arrange
      const mockShowEvent: ShowMenuEvent = {
        event: new MouseEvent('mouseover'),
        item: { id: '1', label: 'Item 1', expanded: false, items: [{}] },
      };
      const spyOnShowItem = jest.spyOn(component.onShowItem, 'emit');
      // Act
      component.showItem(mockShowEvent);

      // Assert
      expect(spyOnShowItem).toHaveBeenCalledWith({
        event: mockShowEvent.event,
        item: mockShowEvent.item,
      });
    });
  });

  describe('hideItem method', () => {
    it('should emit "onHideItem" with event when "event and item" are provided', () => {
      // Arrange
      const mockHideMenuEvent: HideMenuEvent = {
        event: new MouseEvent('mouseout'),
        item: { id: '1', label: 'Item 1', expanded: false, items: [] },
      };
      const spyOnHideItem = jest.spyOn(component.onHideItem, 'emit');

      // Act
      component.hideItem(mockHideMenuEvent);

      // Assert
      expect(spyOnHideItem).toHaveBeenCalledWith({
        event: mockHideMenuEvent.event,
        item: mockHideMenuEvent.item,
      });
    });
    it('should emit "onHideItem" with undefined when no event is provided', () => {
      // Arrange
      const spyOnHideItem = jest.spyOn(component.onHideItem, 'emit');

      // Act
      component.hideItem();

      // Assert
      expect(spyOnHideItem).toHaveBeenCalledWith(undefined);
    });
  });

  describe('clickItem method', () => {
    it('should emit "onClickItem" and call "toggleMenuItem" when "item.disabled" is not true', () => {
      // Arrange
      const item: InfMenuItem = { id: '1', label: 'Item 1', disabled: false };
      const event = new Event('click');
      const toggleItemEvent: ToggleItemEvent = { event, item };
      const spyEmit = jest.spyOn(component.onClickItem, 'emit');
      const spyToggleMenuItem = jest.spyOn(component, 'toggleMenuItem');

      // Act
      component.clickItem(toggleItemEvent);

      // Assert
      expect(spyEmit).toHaveBeenCalledWith(toggleItemEvent);
      expect(spyToggleMenuItem).toHaveBeenCalledWith(toggleItemEvent);
    });

    it('should not emit "onClickItem" or call "toggleMenuItem" when "item.disabled" is true', () => {
      // Arrange
      const item: InfMenuItem = { id: '1', label: 'Item 1', disabled: true };
      const event = new Event('click');
      const toggleItemEvent: ToggleItemEvent = { event, item };
      const spyEmit = jest.spyOn(component.onClickItem, 'emit');
      const spyToggleMenuItem = jest.spyOn(component, 'toggleMenuItem');

      // Act
      component.clickItem(toggleItemEvent);

      // Assert
      expect(spyEmit).not.toHaveBeenCalled();
      expect(spyToggleMenuItem).not.toHaveBeenCalled();
    });

    it('should emit "onClickItem" and call "toggleMenuItem" when "event and item" are undefined', () => {
      // Arrange
      const toggleItemEvent: ToggleItemEvent = {};
      const spyEmit = jest.spyOn(component.onClickItem, 'emit');
      const spyToggleMenuItem = jest.spyOn(component, 'toggleMenuItem');

      // Act
      component.clickItem(toggleItemEvent);

      // Assert
      expect(spyEmit).toHaveBeenCalled();
      expect(spyToggleMenuItem).toHaveBeenCalledWith(toggleItemEvent);
    });

    it('should call "item.command" event when item.command is provided', () => {
      // Arrange
      const mockItemCommand = jest.fn();
      const item: InfMenuItem = {
        id: '1',
        label: 'Item 1',
        command: mockItemCommand,
        disabled: false,
      };
      const event = new Event('click');
      const toggleItemEvent: ToggleItemEvent = { event, item };

      // Act
      component.clickItem(toggleItemEvent);

      // Assert
      expect(mockItemCommand).toHaveBeenCalledWith({
        originalEvent: event,
        item,
      });
    });

    it('should not call "item.command" event when item.command is not provided', () => {
      // Arrange
      const mockItemCommand = jest.fn();
      const item: InfMenuItem = {
        id: '1',
        label: 'Item 1',
        disabled: false,
      };
      const event = new Event('click');
      const toggleItemEvent: ToggleItemEvent = { event, item };

      // Act
      component.clickItem(toggleItemEvent);

      // Assert
      expect(mockItemCommand).not.toHaveBeenCalledWith({
        originalEvent: event,
        item,
      });
    });
  });

  describe('keydown method', () => {
    it('should call "hideItem" and "focus btn" when event.key is "Escape"', () => {
      // Arrange
      const mockBtnFocus = { focus: jest.fn() };
      const keydownEvent: KeydownEvent = {
        event: new KeyboardEvent('keydown', { key: 'Escape' }),
        btn: mockBtnFocus as any,
      };
      const spyHide = jest.spyOn(component, 'hideItem');

      // Act
      component.keydown(keydownEvent);

      // Assert
      expect(spyHide).toHaveBeenCalledWith(keydownEvent.event);
      expect(mockBtnFocus.focus).toBeDefined();
      expect(mockBtnFocus.focus).toHaveBeenCalled();
    });
    it('should not call "hideItem" or "focus btn" when event.key is not "Escape"', () => {
      // Arrange
      const mockBtnFocus = { focus: jest.fn() };
      const keydownEvent: KeydownEvent = {
        event: new KeyboardEvent('keydown', { key: 'Enter' }),
        btn: mockBtnFocus as any,
      };
      const spyHide = jest.spyOn(component, 'hideItem');

      // Act
      component.keydown(keydownEvent);

      // Assert
      expect(spyHide).not.toHaveBeenCalled();
      expect(mockBtnFocus.focus).toBeDefined();
      expect(mockBtnFocus.focus).not.toHaveBeenCalled();
    });

    it('should call "hideItem" but not "focus btn" when event.key is "Escape" and btn is null', () => {
      // Arrange
      const keydownEvent: KeydownEvent = {
        event: new KeyboardEvent('keydown', { key: 'Escape' }),
        btn: null,
      };
      const spyHide = jest.spyOn(component, 'hideItem');

      // Act
      component.keydown(keydownEvent);

      // Assert
      expect(spyHide).toHaveBeenCalledWith(keydownEvent.event);
      expect(keydownEvent.btn?.focus).toBeUndefined();
    });

    it('should call "hideItem" but not "focus btn" when event.key is "Escape" and btn is undefined', () => {
      // Arrange
      const keydownEvent: KeydownEvent = {
        event: new KeyboardEvent('keydown', { key: 'Escape' }),
        btn: undefined,
      };
      const spyHide = jest.spyOn(component, 'hideItem');

      // Act
      component.keydown(keydownEvent);

      // Assert
      expect(spyHide).toHaveBeenCalledWith(keydownEvent.event);
      expect(keydownEvent.btn?.focus).toBeUndefined();
    });
    it('should not call "hideItem" or "focus btn" when event.key is not "Escape" and btn is null', () => {
      // Arrange
      const keydownEvent: KeydownEvent = {
        event: new KeyboardEvent('keydown', { key: 'Enter' }),
        btn: null,
      };
      const spyHide = jest.spyOn(component, 'hideItem');

      // Act
      component.keydown(keydownEvent);

      // Assert
      expect(spyHide).not.toHaveBeenCalled();
      expect(keydownEvent.btn?.focus).toBeUndefined();
    });
  });
});

@Component({
  template: '<div></div>',
})
class TestMenuComponent extends BaseMenuComponent {
  public testToggleExpanded(
    items: InfMenuItem[],
    itemId: string,
    shouldHide: boolean,
  ): InfMenuItem[] {
    return this.toggleExpanded(items, itemId, shouldHide);
  }

  public testActiveItem() {
    return this.activeItem();
  }
}

describe('TestMenuComponent includes BaseMenuComponent with "toggleExpanded" method and "activeItem" signal', () => {
  let component: TestMenuComponent;
  let fixture: ComponentFixture<TestMenuComponent>;
  let menuStateStub: Partial<MenuState>;

  beforeEach(async () => {
    menuStateStub = {
      toggle$: new BehaviorSubject(null),
      processItems: (items: any[]) => items.map((item) => ({ ...item })),
    };

    await TestBed.configureTestingModule({
      declarations: [TestMenuComponent],
      providers: [{ provide: MenuState, useValue: menuStateStub }],
    }).compileComponents();

    fixture = TestBed.createComponent(TestMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('toggleExpanded method', () => {
    describe('Expanding and collapsing items', () => {
      it('should collapse all items when "shouldHide" is true', () => {
        // Arrange
        const items: InfMenuItem[] = [
          { id: '1', label: 'Item 1', expanded: true, items: [] },
          { id: '2', label: 'Item 2', expanded: true, items: [] },
        ];
        const itemId = '1';
        const shouldHide = true;

        // Act
        const result = component.testToggleExpanded(items, itemId, shouldHide);

        // Assert
        expect(result).toBeDefined();
        expect(result.length).toBe(2);
        expect(result[0].expanded).toBe(false);
        expect(result[1].expanded).toBe(false);
      });

      it('should expand the specified item and its parent when "shouldHide" is false', () => {
        // Arrange
        const items: InfMenuItem[] = [
          {
            id: '1',
            label: 'Item 1',
            expanded: false,
            items: [
              { id: '11', label: 'Item 1.1', expanded: false, items: [] },
            ],
          },
        ];
        const itemId = '11';
        const shouldHide = false;

        // Act
        const result = component.testToggleExpanded(items, itemId, shouldHide);

        // Assert
        expect(result).toBeDefined();
        expect(items[0].expanded).toBe(true);
        expect(items[0].items[0].expanded).toBe(true);
      });

      it('should not affect already expanded items when "shouldHide" is false', () => {
        // Arrange
        const items: InfMenuItem[] = [
          {
            id: '1',
            label: 'Item 1',
            expanded: true,
            items: [
              { id: '11', label: 'Item 1.1', expanded: false, items: [] },
            ],
          },
        ];
        const itemId = '11';
        const shouldHide = false;

        // Act
        const result = component.testToggleExpanded(items, itemId, shouldHide);

        // Assert
        expect(result).toBeDefined();
        expect(items[0].expanded).toBe(true);
        expect(items[0].items[0].expanded).toBe(true);
      });

      it('should handle when no item matches "itemId" and "shouldHide" is false', () => {
        // Arrange
        const items: InfMenuItem[] = [
          { id: '1', label: 'Item 1', expanded: false, items: [] },
          { id: '2', label: 'Item 2', expanded: false, items: [] },
        ];
        const itemId = '3';
        const shouldHide = false;

        // Act
        const result = component.testToggleExpanded(items, itemId, shouldHide);

        // Assert
        expect(result.length).toBe(2);
        expect(result[0].expanded).toBe(false);
        expect(result[1].expanded).toBe(false);
      });

      it('should expand parents when some child items are already expanded', () => {
        // Arrange
        const items: InfMenuItem[] = [
          {
            id: '1',
            label: 'Item 1',
            expanded: false,
            items: [
              { id: '11', label: 'Item 1.1', expanded: true, items: [] },
              { id: '12', label: 'Item 1.2', expanded: false, items: [] },
            ],
          },
        ];
        const itemId = '12';
        const shouldHide = false;

        // Act
        const result = component.testToggleExpanded(items, itemId, shouldHide);

        // Assert
        expect(result).toBeDefined();
        expect(items[0].expanded).toBe(true);
        expect(items[0].items[0].expanded).toBe(false);
        expect(items[0].items[1].expanded).toBe(true);
      });

      it('should collapse parents when all child items are collapsed', () => {
        // Arrange
        const items: InfMenuItem[] = [
          {
            id: '1',
            label: 'Item 1',
            expanded: true,
            items: [
              { id: '11', label: 'Item 1.1', expanded: false, items: [] },
              { id: '12', label: 'Item 1.2', expanded: false, items: [] },
            ],
          },
        ];
        const itemId = '11';
        const shouldHide = true;

        // Act
        const result = component.testToggleExpanded(items, itemId, shouldHide);

        // Assert
        expect(result).toBeDefined();
        expect(items[0].expanded).toBe(false);
        expect(items[0].items[0].expanded).toBe(false);
        expect(items[0].items[1].expanded).toBe(false);
      });

      it('should expand only the specified item when it has no children', () => {
        // Arrange
        const items: InfMenuItem[] = [
          { id: '1', label: 'Item 1', expanded: false, items: [] },
          { id: '2', label: 'Item 2', expanded: false, items: [] },
        ];
        const itemId = '2';
        const shouldHide = false;

        // Act
        const result = component.testToggleExpanded(items, itemId, shouldHide);

        // Assert
        expect(result).toBeDefined();
        expect(items[0].expanded).toBe(false);
        expect(items[1].expanded).toBe(true);
      });

      it('should handle items with empty children array', () => {
        // Arrange
        const items: InfMenuItem[] = [
          { id: '1', label: 'Item 1', expanded: false, items: [] },
        ];
        const itemId = '1';
        const shouldHide = false;

        // Act
        const result = component.testToggleExpanded(items, itemId, shouldHide);

        // Assert
        expect(result).toBeDefined();
        expect(items[0].expanded).toBe(true);
      });
    });

    describe('Setting activeItem', () => {
      it('should have "activeItem" as null initially', () => {
        // Assert
        expect(component.testActiveItem()).toBeNull();
      });

      it('should set "activeItem" to null and collapse "parent items" when "shouldHide" is true', () => {
        // Arrange
        const items: InfMenuItem[] = [
          { id: '1', label: 'Item 1', expanded: true },
          { id: '2', label: 'Item 2', expanded: false },
        ];
        const itemId = '1';
        const shouldHide = true;

        // Act
        component.testToggleExpanded(items, itemId, shouldHide);

        // Assert
        items.forEach((item) => {
          expect(item.expanded).toBe(false);
          expect(component.testActiveItem()).toBeNull();
        });
      });

      it('should not set "activeItem" to null if "shouldHide" is false', () => {
        // Arrange
        const items: InfMenuItem[] = [
          { id: '1', label: 'Item 1', expanded: false, items: [] },
          { id: '2', label: 'Item 2', expanded: false, items: [] },
        ];
        const itemId = '2';
        const shouldHide = false;

        // Act
        component.testToggleExpanded(items, itemId, shouldHide);

        // Assert
        expect(component.testActiveItem()).not.toBe(null);
        expect(component.testActiveItem()).toEqual(items[1]);
      });

      it('should set "activeItem" to the "first item" when expanding the "first item"', () => {
        // Arrange
        const items: InfMenuItem[] = [
          { id: '1', label: 'Item 1', expanded: false, items: [] },
          { id: '2', label: 'Item 2', expanded: false, items: [] },
        ];
        const itemId = '1'; // to expand the first item.
        const shouldHide = false;

        // Act
        component.testToggleExpanded(items, itemId, shouldHide);

        // Assert
        expect(component.testActiveItem()).toEqual(items[0]);
      });

      it('should set "activeItem" to the "second child" when expanding the "second child"', () => {
        // Arrange
        const items: InfMenuItem[] = [
          {
            id: '1',
            label: 'Item 1',
            expanded: false,
            items: [
              { id: '11', label: 'Item 1.1', expanded: false, items: [] },
              { id: '12', label: 'Item 1.2', expanded: false, items: [] },
            ],
          },
        ];
        const itemId = '12'; // to expand the second child.
        const shouldHide = false;

        // Act
        component.testToggleExpanded(items, itemId, shouldHide);

        // Assert
        expect(component.testActiveItem()).toEqual(items[0].items[1]);
      });

      it('should not change "activeItem" if "toggleExpanded" is called with a non-matching itemId', () => {
        // Arrange
        const items: InfMenuItem[] = [
          { id: '1', label: 'Item 1', expanded: false, items: [] },
          { id: '2', label: 'Item 2', expanded: false, items: [] },
        ];
        const initialActiveItem = component.testActiveItem();
        const itemId = '999'; // Non-matching itemId
        const shouldHide = false;

        // Act
        component.testToggleExpanded(items, itemId, shouldHide);

        // Assert
        expect(component.testActiveItem()).toBe(initialActiveItem);
      });

      it('should not change "activeItem" if "toggleExpanded" is called with an already active itemId', () => {
        // Arrange
        const items: InfMenuItem[] = [
          { id: '1', label: 'Item 1', expanded: true, items: [] },
          { id: '2', label: 'Item 2', expanded: false, items: [] },
        ];
        const initialActiveItem = component.testActiveItem();
        const itemId = '1'; // Already active itemId
        const shouldHide = false;

        // Act
        component.testToggleExpanded(items, itemId, shouldHide);

        // Assert
        expect(component.testActiveItem()).toBe(initialActiveItem);
      });
    });
  });
});

