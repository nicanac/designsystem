import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SideMenuComponent } from './side-menu.component';

import { ActivatedRoute } from '@angular/router';
import { BaseMenuComponent } from '../menu-resources/base-menu.component';
import { ThemeSwitchService } from '../theme-switch/theme-switch.service';
import { Subject, of } from 'rxjs';
import { NavComponent } from '../nav/nav.component';
import { InfMenuItem, ToggleItemEvent } from '../menu-resources/models';
import { MenuState } from '../menu-resources/menu-state';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';
import { getTranslocoModule } from '../test-utils';

const fakeActivatedRoute = {
  snapshot: { data: {} },
} as ActivatedRoute;

describe('SideMenuComponent', () => {
  let component: SideMenuComponent;
  let fixture: ComponentFixture<SideMenuComponent>;
  let mockMenuState: any;
  let mockThemeSwitchService: jest.Mocked<ThemeSwitchService>;

  const byCss = (
    selector: string,
    searchIn: DebugElement = fixture.debugElement,
  ) => searchIn.query(By.css(selector));

  beforeEach(async () => {
    mockMenuState = {
      toggle$: new Subject<any>(),
      processItems: (items: any[]) => items.map((item) => ({ ...item })),
      unbindOutsideClickListener: jest.fn(),
      bindOutsideClickListener: jest.fn(),
    };

    mockThemeSwitchService = {
      theme$: of('light'),
      setTheme: jest.fn(),
      prevTheme: null,
      setStylesheet: jest.fn(),
    } as unknown as jest.Mocked<ThemeSwitchService>;

    await TestBed.configureTestingModule({
      imports: [SideMenuComponent, NavComponent, getTranslocoModule()],
      providers: [
        { provide: MenuState, useValue: mockMenuState },
        { provide: ActivatedRoute, useValue: fakeActivatedRoute },
        { provide: ThemeSwitchService, useValue: mockThemeSwitchService },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SideMenuComponent);
    component = fixture.componentInstance;

    // Initialize Signals
    fixture.componentRef.setInput('showSearchNav', undefined);
    fixture.componentRef.setInput('notifications', false);
    fixture.componentRef.setInput('notificationsUrl', '');
    fixture.componentRef.setInput('user', undefined);
    fixture.componentRef.setInput('userMenuItems', [
      { label: 'Item 1', icon: 'pi pi-user' },
    ]);

    fixture.detectChanges();
  });

  afterEach(() => {
    jest.clearAllMocks();
    fixture.destroy();
  });

  it('should create SideMenuComponent', () => {
    expect(component).toBeTruthy();
  });

  describe('Rendering <inf-search-nav>', () => {
    it('should render <inf-search-nav> when "showSearchNav" is true', () => {
      // Arrange
      fixture.componentRef.setInput('showSearchNav', true);

      // Act
      fixture.detectChanges();

      // Assert
      const searchNavElement = byCss('inf-search-nav');
      expect(searchNavElement).toBeTruthy();
    });

    it('should not render <inf-search-nav> when "showSearchNav" is false', () => {
      // Arrange
      fixture.componentRef.setInput('showSearchNav', false);

      // Act
      fixture.detectChanges();

      // Assert
      const searchNavElement = byCss('inf-search-nav');
      expect(searchNavElement).toBeFalsy();
    });
  });

  describe('Rendering <inf-link>', () => {
    it('should render <inf-link> for notifications when conditions are met', () => {
      // Arrange
      fixture.componentRef.setInput('showNotifications', true);
      fixture.componentRef.setInput('notificationsUrl', 'http://example.com');
      fixture.componentInstance.searchTerm.set('');

      // Act
      fixture.detectChanges();

      // Assert
      const notificationLinkElement = byCss('inf-link');
      expect(notificationLinkElement).toBeTruthy();
    });

    it('should not render <inf-link> for notifications when "showNotifications" is false', () => {
      // Arrange
      fixture.componentRef.setInput('showNotifications', false);

      // Act
      fixture.detectChanges();

      // Assert
      const notificationLinkElement = byCss('inf-link');
      expect(notificationLinkElement).toBeFalsy();
    });

    it('should not render <inf-link> for notifications when "notificationsUrl" is empty', () => {
      // Arrange
      fixture.componentRef.setInput('notificationsUrl', '');

      // Act
      fixture.detectChanges();

      // Assert
      const notificationLinkElement =
        fixture.debugElement.nativeElement.querySelector('inf-link');
      expect(notificationLinkElement).toBeFalsy();
    });
  });

  describe('Rendering <inf-nav>', () => {
    it('should render or not <inf-nav> for various value of model()', () => {
      // Arrange
      const testModelCases = [
        {
          title: 'model no-empty',
          model: [{ label: 'item1' }, { label: 'item2' }],
          expected: true,
        },
        {
          title: 'model empty array',
          model: [],
          expected: true,
        },
        {
          title: 'model null',
          model: null,
          expected: false,
        },
        {
          title: 'model undefined',
          model: undefined,
          expected: false,
        },
      ];

      testModelCases.forEach(({ title, model, expected }) => {
        // Act
        fixture.componentInstance.model.set(model);
        fixture.detectChanges();

        try {
          // Assert
          const navElement = byCss('inf-nav');
          expect(!!navElement).toBe(expected);
          expect(component.model()).toEqual(model);
        } catch (error) {
          throw new Error(
            `Test failed for case: ${title}.\n${
              error instanceof Error ? error.message : error
            }`,
          );
        }
      });
    });
  });

  describe('Rendering <inf-user-menu>', () => {
    it('should render or not <inf-user-menu> for various value of user()', () => {
      // Arrange
      const testUserCases = [
        {
          title: 'user no-empty',
          user: { name: 'John Doe', id: 123 },
          expected: true,
        },
        {
          title: 'user null',
          user: null,
          expected: false,
        },
        {
          title: 'user undefined',
          user: undefined,
          expected: false,
        },
      ];

      testUserCases.forEach(({ title, user, expected }) => {
        // Act
        fixture.componentRef.setInput('user', user);
        fixture.detectChanges();

        try {
          // Assert
          const userMenuElement = byCss('inf-user-menu');
          expect(!!userMenuElement).toBe(expected);
        } catch (error) {
          throw new Error(
            `Test failed for case: ${title}.\n${
              error instanceof Error ? error.message : error
            }`,
          );
        }
      });
    });
  });

  describe('setting "showUserIcon"', () => {
    it('should handle "showUserIcon" depending on the passed value', () => {
      // Arrange
      const testISHeaderCases = [
        { title: 'when an empty string is set', value: '', expected: true },
        {
          title: 'when any string is set',
          value: 'any string',
          expected: false,
        },
        { title: 'when false is set', value: false, expected: false },
        { title: 'when true is set', value: true, expected: true },
        { title: 'when null is set', value: null, expected: null },
        {
          title: 'when undefined is set',
          value: undefined,
          expected: undefined,
        },
      ];

      testISHeaderCases.forEach(({ title, value, expected }) => {
        // Act
        fixture.componentRef.setInput('user', { name: 'John Doe', id: 123 });
        fixture.componentRef.setInput('showUserIcon', value);
        fixture.detectChanges();

        try {
          // Assert
          expect(fixture.componentInstance.showUserIcon()).toBe(expected);
        } catch (error) {
          throw new Error(
            `Test failed for case: ${title}.\n${
              error instanceof Error ? error.message : error
            }`,
          );
        }
      });
    });
  });
  describe('effect for "isInputSearch"', () => {
    it('should update "isInputSearch" based on "searchTerm" values', () => {
      // Arrange
      const testSearchTermCases = [
        {
          title: 'searchTerm is a no-emtpy value',
          value: 'test',
          expected: true,
        },
        { title: 'searchTerm is an emtpy value', value: '', expected: true },
        { title: 'searchTerm is an no string', value: '11', expected: true },
        { title: 'searchTerm is null', value: null, expected: false },
        { title: 'searchTerm is undefined', value: undefined, expected: false },
      ];

      testSearchTermCases.forEach(({ title, value, expected }) => {
        // Act
        component.searchTerm.set(value);
        fixture.detectChanges();

        try {
          // Assert
          expect(fixture.componentInstance.isInputSearch).toBe(expected);
        } catch (error) {
          throw new Error(
            `Test failed for case: ${title}.\n${
              error instanceof Error ? error.message : error
            }`,
          );
        }
      });
    });
  });

  describe('effect for "notifications"', () => {
    it('should not display a "warn" when "showNotifications" is false', () => {
      // Arrange
      fixture.componentRef.setInput('showNotifications', false);
      jest.spyOn(console, 'warn').mockImplementation(jest.fn());

      // Act
      fixture.detectChanges();

      // Assert
      expect(console.warn).not.toHaveBeenCalled();
    });

    it('should not display a "warn" when "notificationsUrl" is provided', () => {
      // Arrange
      fixture.componentRef.setInput('notificationsUrl', 'http://example.com');
      jest.spyOn(console, 'warn').mockImplementation(jest.fn());

      // Act
      fixture.detectChanges();

      // Assert
      expect(console.warn).not.toHaveBeenCalled();
    });

    it('should display a "warn" when "showNotifications" is true', () => {
      // Arrange
      fixture.componentRef.setInput('showNotifications', true);
      jest.spyOn(console, 'warn').mockImplementation(jest.fn());

      // Act
      fixture.detectChanges();

      // Assert
      const exptectedWarn =
        'Please add parameter notificationsUrl to SideNavigationComponent';
      expect(console.warn).toHaveBeenCalledWith(exptectedWarn);
    });

    it('should display a "warn" when "showNotifications" is true', () => {
      // Arrange
      fixture.componentRef.setInput('showNotifications', true);
      fixture.componentRef.setInput('notificationsUrl', '');
      jest.spyOn(console, 'warn').mockImplementation(jest.fn());

      // Act
      fixture.detectChanges();

      // Assert
      const exptectedWarn =
        'Please add parameter notificationsUrl to SideNavigationComponent';
      expect(console.warn).toHaveBeenCalledWith(exptectedWarn);
    });
  });

  describe('Rendering "isOpen"', () => {
    it('should apply "--collapsed" class when "visible" is false', () => {
      // Arrange
      fixture.componentRef.setInput('visible', false);

      // Act
      fixture.detectChanges();

      // Assert
      const hostElement = fixture.debugElement.nativeElement;
      expect(hostElement.classList.contains('--collapsed')).toBe(true);
      expect(component.isOpen).toBe(true);
    });

    it('should not apply "--collapsed" class when "visible" is true', () => {
      // Arrange
      fixture.componentRef.setInput('visible', true);

      // Act
      fixture.detectChanges();

      // Assert
      const hostElement = fixture.debugElement.nativeElement;
      expect(hostElement.classList.contains('--collapsed')).toBe(false);
      expect(component.isOpen).toBe(false);
    });
  });

  describe('toggleMenu method', () => {
    it('should toggle menu visibility', () => {
      expect(component.visible()).toBe(false);
      component.toggleMenu();
      expect(component.visible()).toBe(true);
      component.toggleMenu();
      expect(component.visible()).toBe(false);
    });

    it('should call "unbindOutsideClickListener()" when toggleMenu()', () => {
      // Arrange
      jest.spyOn(component.menuState, 'unbindOutsideClickListener');

      // Act
      component.toggleMenu();

      // Assert
      expect(component.menuState.unbindOutsideClickListener).toHaveBeenCalled();
    });

    it('should call "bindOutsideClickListener()" when "activeItem" returns truthy', () => {
      // Arrange
      jest
        .spyOn(component.menuState, 'bindOutsideClickListener')
        .mockReturnValue();

      // @ts-ignore
      jest.spyOn(component, 'activeItem').mockReturnValue('some string');

      // Act
      component.toggleMenu();

      // Assert
      expect(component.menuState.bindOutsideClickListener).toHaveBeenCalled();
    });

    it('should not call "bindOutsideClickListener()" when "activeItem" returns falsy', () => {
      // Arrange
      jest
        .spyOn(component.menuState, 'bindOutsideClickListener')
        .mockReturnValue();
      // @ts-ignore
      jest.spyOn(component, 'activeItem').mockReturnValue(null);

      // Act
      component.toggleMenu();

      // Assert
      expect(
        component.menuState.bindOutsideClickListener,
      ).not.toHaveBeenCalled();
    });
  });

  describe('clickNotification method', () => {
    it('should emit "onClickNotifications" event when clickNotification() is called', () => {
      jest.spyOn(component.onClickNotifications, 'emit');
      component.clickNotification();
      expect(component.onClickNotifications.emit).toHaveBeenCalledWith(null);
    });

    it('should update unread number when clickNotification() is called', () => {
      component.unreadNumber = '5';
      component.clickNotification();
      expect(component.unreadNumber).toBe('0');
    });
  });

  describe('clickItem method', () => {
    it('should call parent "clickItem()" method with correct event', () => {
      // Arrange
      const item: InfMenuItem = { label: 'Item 1' };
      const event = new Event('click');
      const toggleItemEvent: ToggleItemEvent = { event, item };

      jest
        .spyOn(BaseMenuComponent.prototype, 'clickItem')
        .mockImplementation(() => {});

      // Act
      component.clickItem(toggleItemEvent);

      // Assert
      expect(BaseMenuComponent.prototype.clickItem).toHaveBeenCalledWith(
        toggleItemEvent,
      );
    });
    it('should call "unbindOutsideClickListener()" when "clickItem()" is called', () => {
      // Arrange
      const item: InfMenuItem = { label: 'Item 1' };
      const event = new Event('click');
      const toggleItemEvent: ToggleItemEvent = { event, item };
      jest.spyOn(component.menuState, 'unbindOutsideClickListener');

      // Act
      component.clickItem(toggleItemEvent);

      // Assert
      expect(component.menuState.unbindOutsideClickListener).toHaveBeenCalled();
    });

    it('should call "bindOutsideClickListener()" when "clickItem()" is called and "visible" Signal is false', () => {
      // Arrange
      fixture.componentRef.setInput('visible', false);
      const item: InfMenuItem = { label: 'Item 1' };
      const event = new Event('click');
      const toggleItemEvent: ToggleItemEvent = { event, item };
      jest
        .spyOn(component.menuState, 'bindOutsideClickListener')
        .mockReturnValue();

      // Act
      component.clickItem(toggleItemEvent);

      // Assert
      expect(component.menuState.bindOutsideClickListener).toHaveBeenCalled();
    });
  });
});

