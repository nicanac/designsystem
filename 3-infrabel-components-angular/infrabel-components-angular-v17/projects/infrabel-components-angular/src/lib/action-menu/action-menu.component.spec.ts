import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement, Renderer2, TemplateRef } from '@angular/core';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { ActionMenuComponent } from './action-menu.component';
import { OverlayMenuState } from '../menu-resources/overlay-menu-state';
import { HideMenuEvent, InfMenuItem } from '../menu-resources/models';
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from '@ngx-translate/core';
import { By } from '@angular/platform-browser';
import { BaseMenuOverlayComponent } from '../menu-resources/base-menu-overlay.component';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { ActivatedRoute } from '@angular/router';
import { InfTemplateDirective } from '../inf-template/inf-template.directive';

const fakeActivatedRoute = {
  snapshot: { data: {} },
} as ActivatedRoute;

jest.useFakeTimers();
describe('ActionMenuComponent', () => {
  let component: ActionMenuComponent;
  let fixture: ComponentFixture<ActionMenuComponent>;
  let mockTemplate: TemplateRef<any>;

  let mockItems: InfMenuItem[] = [];
  const mockMouseEvent = new MouseEvent('click');
  const mockButton = document.createElement('button');

  const mockSubMenu = document.createElement('div');
  mockSubMenu.className = 'existing-class';

  const mockEvent = {
    item: { label: 'Item 1' },
    subMenu: mockSubMenu,
    event: new MouseEvent('click'),
  };

  const byCss = (
    selector: string,
    searchIn: DebugElement = fixture.debugElement,
  ) => searchIn.query(By.css(selector));

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [
        ActionMenuComponent,
        InfTemplateDirective,
        NoopAnimationsModule,
        OverlayPanelModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [
        OverlayMenuState,
        BaseMenuOverlayComponent,
        { provide: ActivatedRoute, useValue: fakeActivatedRoute },
        { provide: Renderer2, useValue: {} },
      ],
    });
    fixture = TestBed.createComponent(ActionMenuComponent);
    component = fixture.componentInstance;

    // Mock InfTemplateDirective implemented but not tested.
    const mockInfTemplateDirectives: InfTemplateDirective[] = [
      {
        type: 'null',
        getType: jest.fn().mockReturnValue('null'),
        template: null,
      },
      {
        type: 'itemSwitch',
        getType: jest.fn().mockReturnValue('itemSwitch'),
        template: {} as TemplateRef<any>,
      },
    ];

    Object.defineProperty(component, 'infTemplates', {
      value: () => mockInfTemplateDirectives,
    });

    // Initialaze: InputSignals and Data
    mockItems = [{ label: 'Item 1', url: 'http://example.com' }];
    fixture.componentRef.setInput('popup', false);
    fixture.componentRef.setInput('model', mockItems);
    fixture.detectChanges();

    await fixture.whenStable();
  });

  afterEach(() => {
    mockItems = [];
    fixture.componentRef.setInput('model', []);
    jest.clearAllTimers();
    fixture.detectChanges();
  });

  it('should create ActionMenuComponent', () => {
    expect(component).toBeTruthy();
  });

  describe('popup Signal', () => {
    it('should correctly transform the "popup" input value', () => {
      // Test when popup is a boolean
      fixture.componentRef.setInput('popup', true);
      fixture.detectChanges();
      expect(component.popup()).toBe(true);

      fixture.componentRef.setInput('popup', false);
      fixture.detectChanges();
      expect(component.popup()).toBe(false);

      // Test when popup is an empty string
      fixture.componentRef.setInput('popup', '');
      fixture.detectChanges();
      expect(component.popup()).toBe(true);

      // Test when popup is a non-empty string
      fixture.componentRef.setInput('popup', 'someString');
      fixture.detectChanges();
      expect(component.popup()).toBe(false);
    });
    it('should render <p-overlayPanel> when the signal "popup" is true', () => {
      // Arrange
      fixture.componentRef.setInput('popup', true);

      // Act
      fixture.detectChanges();

      // Assert
      const overlayPanelElement = byCss('p-overlayPanel');
      expect(overlayPanelElement).toBeTruthy();
    });

    it('should render <inf-nav> when the signal "popup" is false', () => {
      // Arrange
      fixture.componentRef.setInput('popup', false);
      fixture.componentRef.setInput('model', mockItems);

      // Act
      fixture.detectChanges();

      // Assert
      const navElement = byCss('inf-nav');
      expect(navElement).toBeTruthy();
    });
  });
  describe('classPrefix attribute', () => {
    it('should render "inf-nav" component with the given "classPrefix" attribute', () => {
      const actionMenuComponent: HTMLElement =
        fixture.nativeElement.querySelector('inf-nav');
      const expectedClassPrefix = 'action-menu';

      expect(actionMenuComponent).toBeTruthy();
      expect(actionMenuComponent.getAttribute('classPrefix')).toBe(
        expectedClassPrefix,
      );
    });
  });
  describe('toggleOverlay method', () => {
    it('should toggle the overlay when toggleOverlay is called', () => {
      // Arrange
      fixture.componentRef.setInput('popup', true);
      fixture.componentRef.setInput('model', mockItems);
      fixture.detectChanges();

      const overlayPanelInstance = byCss('p-overlayPanel')
        .componentInstance as OverlayPanel;
      const toggleSpy = jest.spyOn(overlayPanelInstance, 'toggle');

      // Act to open the overlay
      component.toggleOverlay(mockMouseEvent, mockButton);

      // Assert
      expect(toggleSpy).toHaveBeenCalledWith(mockMouseEvent, mockButton);
    });

    it('should emit "onShow" when overlay becomes visible', () => {
      // Arrange
      fixture.componentRef.setInput('popup', true);
      fixture.componentRef.setInput('model', mockItems);
      fixture.detectChanges();

      const overlayPanelInstance = byCss('p-overlayPanel')
        .componentInstance as OverlayPanel;
      const onShowSpy = jest.spyOn(component.onShow, 'emit');
      const onHideSpy = jest.spyOn(component.onHide, 'emit');

      // Act to open the overlay
      component.toggleOverlay(mockMouseEvent, mockButton);
      overlayPanelInstance.overlayVisible = true;
      fixture.detectChanges();

      // Assert
      expect(onShowSpy).toHaveBeenCalled();
      expect(onHideSpy).not.toHaveBeenCalled();
    });

    it('should emit "onHide" when overlay becomes hidden', () => {
      // Arrange
      fixture.componentRef.setInput('model', mockItems);
      fixture.componentRef.setInput('popup', true);
      fixture.detectChanges();

      const overlayPanelInstance = byCss('p-overlayPanel')
        .componentInstance as OverlayPanel;
      const onHideSpy = jest.spyOn(component.onHide, 'emit');
      const onShowSpy = jest.spyOn(component.onShow, 'emit');

      // Act to open the overlay
      overlayPanelInstance.overlayVisible = true;
      component.toggleOverlay(mockMouseEvent, mockButton);
      fixture.detectChanges();

      // Act to close the overlay
      overlayPanelInstance.overlayVisible = false;
      fixture.detectChanges();

      // Assert
      expect(onHideSpy).toHaveBeenCalled();
      expect(onShowSpy).not.toHaveBeenCalled();
    });
  });

  describe('hideItem method', () => {
    it('should "hide" overlay and emit "onHide" when "item" has no sub-items', () => {
      // Arrange
      fixture.componentRef.setInput('model', mockItems);
      fixture.componentRef.setInput('popup', true);
      fixture.detectChanges();

      const mockHideMenuEvent: HideMenuEvent = {
        item: { label: 'Item 1', items: null },
        event: new MouseEvent('click'),
      };

      const superHideItemSpy = jest.spyOn(
        BaseMenuOverlayComponent.prototype,
        'hideItem',
      );

      const overlayHideSpy = jest.spyOn(component.overlay(), 'hide');
      const onHideEmitSpy = jest.spyOn(component.onHide, 'emit');

      // Act
      component.hideItem(mockHideMenuEvent);

      // Assert
      expect(superHideItemSpy).toHaveBeenCalledWith(mockHideMenuEvent);
      expect(overlayHideSpy).toHaveBeenCalled();
      expect(onHideEmitSpy).toHaveBeenCalledWith(mockHideMenuEvent.event);
    });

    it('should not "hide" overlay and not emit "onHide" when "item" has sub-items', () => {
      // Arrange
      fixture.componentRef.setInput('model', mockItems);
      fixture.componentRef.setInput('popup', true);
      fixture.detectChanges();

      const mockHideMenuEvent: HideMenuEvent = {
        item: { label: 'Item 1', items: [{ label: 'Sub-item 1' }] },
        event: new MouseEvent('click'),
      };

      const superHideItemSpy = jest.spyOn(
        BaseMenuOverlayComponent.prototype,
        'hideItem',
      );
      const overlayHideSpy = jest.spyOn(component.overlay(), 'hide');
      const onHideEmitSpy = jest.spyOn(component.onHide, 'emit');

      // Act
      component.hideItem(mockHideMenuEvent);

      // Assert
      expect(superHideItemSpy).toHaveBeenCalledWith(mockHideMenuEvent);
      expect(overlayHideSpy).not.toHaveBeenCalled();
      expect(onHideEmitSpy).not.toHaveBeenCalled();
    });
  });
  describe('toggleMenuItem method', () => {
    beforeAll(() => {
      Object.defineProperty(window, 'outerWidth', {
        value: 1200,
        configurable: true,
      });
    });

    afterAll(() => {
      delete window.outerWidth;
    });
    it('should call super.toggleMenuItem with the correct arguments', () => {
      // Arrange
      const superToggleMenuItemSpy = jest.spyOn(
        BaseMenuOverlayComponent.prototype,
        'toggleMenuItem',
      );

      // Act
      component.toggleMenuItem(mockEvent);
      fixture.detectChanges();

      // Assert
      expect(superToggleMenuItemSpy).toHaveBeenCalledWith(mockEvent);
    });

    it('should remove the "existing class" and add the "wrapper class" to subMenu', () => {
      // Act
      component.toggleMenuItem(mockEvent);

      // Assert
      expect(mockSubMenu.className).not.toBe('existing-class');
      expect(mockSubMenu.className).toBe('action-menu__submenu-wrapper');
    });

    it('should add "center-horizontal" class when "subMenu" right exceeds window width and left is less than 0', () => {
      // Arrange
      const mockGetBoundingClientRect = jest.fn(() => ({
        top: 10,
        left: -10, // Assume a negative value
        right: 1300, // Assume a value greater than window.outerWidth
        bottom: 300,
        width: 100,
        height: 100,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      mockSubMenu.getBoundingClientRect = mockGetBoundingClientRect;

      // Act
      component.toggleMenuItem(mockEvent);
      jest.runAllTimers(); // Fast-forward the setTimeout

      // Assert
      expect(mockSubMenu.className).toBe(
        'action-menu__submenu-wrapper action-menu__submenu-wrapper--center-horizontal',
      );
    });
    it('should add "left" class when "subMenu" right exceeds window width and left is greater than or equal to 0', () => {
      // Arrange
      const mockGetBoundingClientRect = jest.fn(() => ({
        top: 10,
        left: 100,
        right: 1300, // Assume a value greater than window.outerWidth
        bottom: 300, // Assume a value smaller than window.outerWidth
        width: 100,
        height: 100,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      mockSubMenu.getBoundingClientRect = mockGetBoundingClientRect;

      // Act
      component.toggleMenuItem(mockEvent);
      jest.runAllTimers(); // Fast-forward the setTimeout

      // Assert
      expect(mockSubMenu.className).toBe(
        'action-menu__submenu-wrapper action-menu__submenu-wrapper--left',
      );
    });

    it('should add "center-vertical" class when "subMenu" bottom exceeds window height and top is less than 0', () => {
      // Arrange
      const mockGetBoundingClientRect = jest.fn(() => ({
        top: -10,
        left: 100,
        right: 1100,
        bottom: 1300,
        width: 100,
        height: 100,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      mockSubMenu.getBoundingClientRect = mockGetBoundingClientRect;

      // Act
      component.toggleMenuItem(mockEvent);
      jest.runAllTimers(); // Fast-forward the setTimeout

      // Assert
      expect(mockSubMenu.className).toBe(
        'action-menu__submenu-wrapper action-menu__submenu-wrapper--center-vertical',
      );
    });

    it('should add "top" class when subMenu bottom exceeds window height and top is greater than or equal to 0', () => {
      // Arrange
      const mockGetBoundingClientRect = jest.fn(() => ({
        top: 100,
        left: 100,
        right: 1100,
        bottom: 1300,
        width: 100,
        height: 100,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      mockSubMenu.getBoundingClientRect = mockGetBoundingClientRect;

      // Act
      component.toggleMenuItem(mockEvent);
      jest.runAllTimers(); // Fast-forward the setTimeout

      // Assert
      expect(mockSubMenu.className).toBe(
        'action-menu__submenu-wrapper action-menu__submenu-wrapper--top',
      );
    });

    it('should add appropriate classes when "subMenu" is out of bounds both vertically and horizontally', () => {
      // Arrange
      const mockGetBoundingClientRect = jest.fn(() => ({
        top: -10, // Assume a negative value for top
        left: -10, // Assume a negative value for left
        right: 1300, // Assume a value greater than window.outerWidth for right
        bottom: 1300, // Assume a value greater than window.outerHeight for bottom
        width: 100,
        height: 100,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      mockSubMenu.getBoundingClientRect = mockGetBoundingClientRect;

      // Act
      component.toggleMenuItem(mockEvent);
      jest.runAllTimers(); // Fast-forward the setTimeout

      // Assert
      expect(mockSubMenu.className).toBe(
        'action-menu__submenu-wrapper action-menu__submenu-wrapper--center-horizontal action-menu__submenu-wrapper--center-vertical',
      );
    });
    it('should not add any positional classes when "subMenu" is fully within bounds', () => {
      // Arrange
      const mockGetBoundingClientRect = jest.fn(() => ({
        top: 10,
        left: 10,
        right: 1000, // Assume a value smaller than window.outerWidth
        bottom: 500, // Assume a value smaller than window.outerHeight
        width: 100,
        height: 100,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      mockSubMenu.getBoundingClientRect = mockGetBoundingClientRect;

      // Act
      component.toggleMenuItem(mockEvent);
      jest.runAllTimers(); // Fast-forward the setTimeout

      // Assert
      expect(mockSubMenu.className).toBe('action-menu__submenu-wrapper');
    });
  });
});
