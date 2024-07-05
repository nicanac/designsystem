import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavComponent } from './nav.component';
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from '@ngx-translate/core';
import { InfMenuItem } from '../menu-resources/models';
import { ActivatedRoute } from '@angular/router';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { LinkComponent } from '../link/link.component';

const fakeActivatedRoute = {
  snapshot: { data: {} },
} as ActivatedRoute;
describe('NavComponent', () => {
  let component: NavComponent;
  let fixture: ComponentFixture<NavComponent>;
  let mockItems: InfMenuItem[] = [];

  const byCssAll = (
    selector: string,
    searchIn: DebugElement = fixture.debugElement,
  ) => searchIn.queryAll(By.css(selector));

  const byCss = (
    selector: string,
    searchIn: DebugElement = fixture.debugElement,
  ) => searchIn.query(By.css(selector));

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        NavComponent,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [{ provide: ActivatedRoute, useValue: fakeActivatedRoute }],
    }).compileComponents();

    fixture = TestBed.createComponent(NavComponent);
    component = fixture.componentInstance;

    // Initialaze: InputSignals
    fixture.componentRef.setInput('classPrefix', 'test-Prefix');
    fixture.componentRef.setInput('model', mockItems);
    fixture.detectChanges();

    await fixture.whenStable();
  });
  afterEach(() => {
    jest.clearAllMocks(); // Clear all mocks to ensure no interference between tests
    fixture.destroy(); // Ensure the fixture is properly destroyed

    mockItems = [];
  });
  it('should create NavComponent', () => {
    expect(component).toBeTruthy();
  });

  describe('should handle <ul> element at the level 0', () => {
    it('should contain <ul> element at the level 0 for various states of "items"', () => {
      // Arrange
      const testULCases = [
        {
          title: 'items with elements',
          items: [{ label: 'Item 1' }, { label: 'Item 2' }],
          expectedLength: 1,
          level: 0,
        },
        {
          title: 'items with empty array',
          items: [{}],
          expectedLength: 1,
          level: 0,
        },
        {
          title: 'undefined for items',
          items: undefined,
          expectedLength: 1,
          level: 0,
        },
        {
          title: 'null for items',
          items: null,
          expectedLength: 1,
          level: 0,
        },
      ];

      testULCases.forEach(({ title, items, expectedLength, level }) => {
        // Act
        fixture.componentRef.setInput('model', items);
        fixture.detectChanges();
        // Assert
        const ulElementAtLevel0 = byCssAll(
          `.test-Prefix__list--level-${level}`,
        );

        try {
          expect(ulElementAtLevel0.length).toBe(expectedLength);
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

  describe('should handle nested <ul> element at the level 1', () => {
    it('should contain appropriate <ul> elements based on "sub-item" presence', () => {
      // Arrange
      const testNestedULCases = [
        {
          title: 'items with sub-items',
          items: [{ label: 'Item 1', items: [{ label: 'SubItem 1' }] }],
          expectedLength: 1,
          level: 1,
        },
        {
          title: 'items without any sub-items',
          items: [{ label: 'Item 1', inputSwitch: true }],
          expectedLength: 0,
          level: 1,
        },
      ];

      testNestedULCases.forEach(({ title, items, expectedLength, level }) => {
        // Act
        fixture.componentRef.setInput('model', items);
        fixture.detectChanges();
        // Assert
        const ulElementAtLevel1 = byCssAll(
          `.test-Prefix__list--level-${level}`,
        );
        try {
          expect(ulElementAtLevel1.length).toBe(expectedLength);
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

  describe('should handle <li> element for "menu items', () => {
    it('should render correct number of "menu items"', () => {
      // Arrange
      const testLICases = [
        {
          title: 'items with sub-items',
          items: [{ label: 'Item 2', items: [{ label: 'SubItem 1' }] }],
          expectedLength: 2,
        },
        {
          title: 'items without sub-items',
          items: [
            { label: 'Item 1' },
            { label: 'Item 2' },
            { label: 'Item 3' },
          ],
          expectedLength: 3,
        },
        { title: 'items with empty array', items: [], expectedLength: 0 },
        { title: 'undefined for items', items: undefined, expectedLength: 0 },
        { title: 'null for items', items: null, expectedLength: 0 },
      ];

      testLICases.forEach(({ title, items, expectedLength }) => {
        // Act
        fixture.componentRef.setInput('model', items);
        fixture.detectChanges();
        // Assert
        const liElements = byCssAll('li');

        try {
          expect(liElements.length).toBe(expectedLength);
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

  describe('should handle <li> separator for element for "menu items', () => {
    it('should render separators correctly', () => {
      // Arrange
      const testSeparatorCases = [
        {
          title: 'items has separator',
          items: [{ label: 'Item1', separator: true }],
          expected: true,
        },
        {
          title: 'items has  not separator',
          items: [{ label: 'Item1', separator: false }],
          expected: false,
        },
        {
          title: 'items with the separator not provided',
          items: [{ label: 'Item1' }],
          expected: false,
        },
      ];

      testSeparatorCases.forEach(({ title, items, expected }) => {
        // Act
        fixture.componentRef.setInput('model', items);
        fixture.detectChanges();
        // Assert
        const separatorElement = byCss('.test-Prefix__separator');

        try {
          expect(!!separatorElement).toBe(expected);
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

  describe('LinkComponent rendering', () => {
    it('should render "InfLink" component correctly based on item properties', () => {
      // Arrange
      const testInfLinkCases = [
        {
          title: 'items with routerLinnk',
          items: [{ label: 'Item 1', routerLink: '/item1' }],
          expected: true,
        },
        {
          title: 'items with url',
          items: [{ label: 'Item 1', url: 'http://example.com' }],
          expected: true,
        },
        {
          title: 'items without routerLinnk, url',
          items: [{ label: 'Item 1' }],
          expected: false,
        },
      ];

      testInfLinkCases.forEach(({ title, items, expected }) => {
        // Act
        fixture.componentRef.setInput('model', items);
        fixture.detectChanges();
        // Assert
        const infLinkElement = byCss('inf-link');
        try {
          expect(!!infLinkElement).toBe(expected);
        } catch (error) {
          throw new Error(
            `Test failed for case: ${title}.\n${
              error instanceof Error ? error.message : error
            }`,
          );
        }
      });
    });

    it('should pass correct properties to "InfLink" component', () => {
      // Arrange
      const mockItem = {
        label: 'Item 1',
        url: 'http://example.com',
        icon: 'pi pi-fw pi-home',
        isShowAll: true,
      };
      const expectedProps = {
        url: 'http://example.com',
        icon: 'pi pi-fw pi-home',
        linkLabel: 'Item 1',
        styleClass: 'p-button p-button-link',
      };

      // Act
      fixture.componentRef.setInput('model', [mockItem]);
      fixture.detectChanges();

      // Assert
      const infLinkElement = byCss('inf-link');
      const infLinkInstance = infLinkElement.componentInstance as LinkComponent;
      expect(infLinkInstance.url).toBe(expectedProps.url);
      expect(infLinkInstance.icon).toBe(expectedProps.icon);
      expect(infLinkInstance.linkLabel).toBe(expectedProps.linkLabel);
      expect(infLinkInstance.styleClass).toContain(expectedProps.styleClass);
    });

    it('should handle "click events" on "InfLink" component', () => {
      // Arrange
      mockItems = [
        {
          label: 'Item 1',
          url: 'http://example.com',
          icon: 'pi pi-fw pi-home',
        },
      ];

      // Act
      fixture.componentRef.setInput('model', mockItems);
      fixture.detectChanges();
      jest.spyOn(component, 'clickItem');

      // Assert
      const infLinkElement = byCss('inf-link');
      infLinkElement.triggerEventHandler('onClick', new Event('click'));
      expect(component.clickItem).toHaveBeenCalled();
    });

    it('should handle "keydown events" on "InfLink" component', () => {
      // Arrange
      mockItems = [
        {
          label: 'Item 1',
          url: 'http://example.com',
          icon: 'pi pi-fw pi-home',
        },
      ];

      // Act
      fixture.componentRef.setInput('model', mockItems);
      fixture.detectChanges();
      jest.spyOn(component, 'keydown');

      // Assert
      const infLinkElement = byCss('inf-link');
      infLinkElement.triggerEventHandler(
        'keydown',
        new KeyboardEvent('keydown'),
      );
      expect(component.keydown).toHaveBeenCalled();
    });

    it('should render "InfLink" component for the "sub-item" when url id provided', () => {
      // Arrange
      mockItems = [
        {
          label: 'Item 1',
          items: [
            {
              label: 'SubItem 1',
              icon: 'pi pi-fw pi-calendar',
              url: 'http://example.com',
            },
          ],
        },
      ];

      // Act
      fixture.componentRef.setInput('model', mockItems);
      fixture.detectChanges();

      // Assert
      const infLinkElements = fixture.debugElement.queryAll(By.css('inf-link'));
      const infLinkInstanceLevel1 = infLinkElements[0]
        .componentInstance as LinkComponent;

      expect(infLinkInstanceLevel1.styleClass).toContain('__link--level-1');
    });
  });

  describe('should handle button rendering for "items"', () => {
    it('should render or not button for items based on item properties ', () => {
      // Arrange
      const testBtnCases = [
        {
          title: 'items without url',
          item: [{ label: 'Item 1', items: [{ label: 'SubItem 1' }] }],
          buttonClass: 'test-Prefix__link--level-0.p-button',
          expected: true,
        },
        {
          title: 'items with url',
          item: [
            {
              label: 'Item 2',
              url: 'http://example2.com',
              items: [{ label: 'SubItem 2' }],
            },
          ],
          buttonClass: 'test-Prefix__link--level-0.p-button',
          expected: false,
        },
        {
          title: 'items without url and sub-items',
          item: [{ label: 'Item 3' }],
          buttonClass: 'test-Prefix__link--level-0.p-button',
          expected: false,
        },
        {
          title: 'items with command and without sub-items',
          item: [
            {
              label: 'Item 4',
              command: () => console.log('Command executed'),
            },
          ],
          buttonClass: 'test-Prefix__link--level-0.p-button',
          expected: true,
        },
        {
          title: 'items with command and sub-items',
          item: [
            {
              label: 'Item 5',
              command: () => console.log('Command executed'),
              items: [{ label: 'SubItem 5' }],
            },
          ],
          buttonClass: 'test-Prefix__link--level-0.p-button',
          expected: true,
        },
        {
          title: 'items with disable and without sub-items',
          item: [{ label: 'Item 6', disabled: true }],
          buttonClass: 'test-Prefix__link--level-0.p-button',
          expected: true,
        },
        {
          title: 'items with disable and sub-items',
          item: [
            {
              label: 'Item 7',
              disabled: true,
              items: [{ label: 'SubItem 7' }],
            },
          ],
          buttonClass: 'test-Prefix__link--level-0.p-button',
          expected: true,
        },
      ];

      testBtnCases.forEach(({ title, item, buttonClass, expected }) => {
        // Act
        fixture.componentRef.setInput('model', item);
        fixture.detectChanges();
        // Assert
        const buttonElement = byCss(`.${buttonClass}`);
        try {
          expect(!!buttonElement).toBe(expected);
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
  describe('should handle button rendering for "sub-items"', () => {
    it('should render a "button" for the "sub-item" when "disabled" or "command" fields are provided ', () => {
      // Arrange
      mockItems = [
        {
          // 'with disabled in sub-item',
          label: 'Item 1',
          icon: 'pi pi-fw pi-home',
          items: [
            {
              label: 'SubItem 1',
              icon: 'pi pi-fw pi-calendar',
              disabled: true,
            },
            {
              // 'with command in sub-item',
              label: 'SubItem 2',
              icon: 'pi pi-fw pi-calendar',
              command: () => {
                console.log('command');
              },
            },
          ],
        },
      ];

      // Act
      fixture.componentRef.setInput('model', mockItems);
      fixture.detectChanges();

      // Assert
      const buttonSubElements = fixture.debugElement.queryAll(
        By.css('.test-Prefix__link--level-1.p-button'),
      );
      expect(buttonSubElements[0]).toBeTruthy();
      expect(buttonSubElements[1]).toBeTruthy();
    });
    it('should render a "button" for the "item" and  "InfLink" for the "sub-item" when "sub-item" has url', () => {
      // Arrange
      mockItems = [
        {
          // with url in sub-item
          label: 'Item 1',
          items: [
            {
              label: 'SubItem 1',
              icon: 'pi pi-fw pi-calendar',
              url: 'http://example1.com',
            },
          ],
        },
      ];

      // Act
      fixture.componentRef.setInput('model', mockItems);
      fixture.detectChanges();

      // Assert
      const buttonLevel0 = byCssAll('.test-Prefix__link--level-0.p-button');
      const infLinkElements = byCssAll('inf-link');
      const infLinkInstanceLevel1 = infLinkElements[0]
        .componentInstance as LinkComponent;

      expect(buttonLevel0.length).toBe(1);
      expect(buttonLevel0).toBeTruthy();
      expect(infLinkInstanceLevel1.styleClass).toContain('__link--level-1');
    });
  });

  describe('setting isHeader', () => {
    it('should handle "isHeader" depending on the passed value', () => {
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
        fixture.componentRef.setInput('isHeader', value);
        fixture.detectChanges();

        try {
          // Assert
          expect(fixture.componentInstance.isHeader()).toBe(expected);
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
  describe('clickItem method', () => {
    it('should handle clickItem for various cases of parameters', () => {
      // Assert
      const mockEvent = new Event('click');
      const mockItem: InfMenuItem = { label: 'Item 1' };
      const mockSubMenu = document.createElement('div');

      const testclickItemParametersCases = [
        {
          title: 'when event, item, subMenu are provided',
          event: mockEvent,
          item: mockItem,
          subMenu: mockSubMenu,
        },
        {
          title: 'when only event and item are provided',
          event: mockEvent,
          item: mockItem,
          subMenu: undefined,
        },
        {
          title: 'when only item and subMenu are provided',
          event: undefined,
          item: mockItem,
          subMenu: mockSubMenu,
        },
        {
          title: 'when only event is provided',
          event: mockEvent,
          item: undefined,
          subMenu: undefined,
        },
        {
          title: 'when event, item, subMenu are null',
          event: null,
          item: null,
          subMenu: null,
        },
        {
          title: 'when event, item, subMenu are all undefined',
          event: undefined,
          item: undefined,
          subMenu: undefined,
        },
      ];
      jest.spyOn(component.onClickItem, 'emit');

      testclickItemParametersCases.forEach(
        ({ title, event, item, subMenu }) => {
          // Act
          component.clickItem(event, item, subMenu);
          if (item)
            try {
              // Assert
              expect(component.onClickItem.emit).toHaveBeenCalledWith({
                event: event,
                item: item,
                subMenu: subMenu,
              });
            } catch (error) {
              throw new Error(
                `Test failed for case: ${title}.\n${
                  error instanceof Error ? error.message : error
                }`,
              );
            }
        },
      );
    });
  });
  describe('keydown method', () => {
    it('should emit "onKeydown" with "keydown event" and defined "button element"', () => {
      // Arrange
      const mockEvent = new KeyboardEvent('keydown');
      const mockButton = document.createElement('button');
      jest.spyOn(component.onKeydown, 'emit');

      // Act
      component.keydown(mockEvent, mockButton);

      // Assert
      expect(component.onKeydown.emit).toHaveBeenCalledWith({
        event: mockEvent,
        btn: mockButton,
      });
    });
    it('should emit "onKeydown" with "keydown event" and undefined "button element"', () => {
      // Arrange
      const keyboardEvent = new KeyboardEvent('keydown', {
        key: 'Enter',
      });
      jest.spyOn(component.onKeydown, 'emit');

      // Act
      component.keydown(keyboardEvent);

      // Assert
      expect(component.onKeydown.emit).toHaveBeenCalledWith({
        event: keyboardEvent,
        btn: undefined,
      });
    });

    it('should emit "onKeydown" with different "keyboard events"', () => {
      // Arrange
      const keys = ['Enter', 'Escape', 'ArrowUp', 'ArrowDown'];
      jest.spyOn(component.onKeydown, 'emit');

      keys.forEach((key) => {
        const keyboardEvent = new KeyboardEvent('keydown', { key });
        // Act
        component.keydown(keyboardEvent);
        // Assert
        expect(component.onKeydown.emit).toHaveBeenCalledWith({
          event: keyboardEvent,
          btn: undefined,
        });
      });
    });
    it('should handle "onKeydown" with a null "keydonw event"', () => {
      // Arrange
      const keyboardEvent: KeyboardEvent = null;
      jest.spyOn(component.onKeydown, 'emit');

      // Act
      component.keydown(keyboardEvent);

      // Assert
      expect(component.onKeydown.emit).toHaveBeenCalledWith({ event: null });
    });

    it('should handle "onKeydown" with undefined "keydonw event"', () => {
      // Arrange
      const keyboardEvent: KeyboardEvent = undefined;
      jest.spyOn(component.onKeydown, 'emit');

      // Act
      component.keydown(keyboardEvent);

      // Assert
      expect(component.onKeydown.emit).toHaveBeenCalledWith({
        event: undefined,
        btn: undefined,
      });
    });
  });
});
