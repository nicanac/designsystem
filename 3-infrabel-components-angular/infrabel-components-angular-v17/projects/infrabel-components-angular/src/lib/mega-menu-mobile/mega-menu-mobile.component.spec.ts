import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MegaMenuMobileComponent } from './mega-menu-mobile.component';
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
  TranslateService,
} from '@ngx-translate/core';
import { HideMenuEvent, InfMenuItem } from '../menu-resources/models';


describe('MegaMenuMobileComponent', () => {
  let component: MegaMenuMobileComponent;
  let fixture: ComponentFixture<MegaMenuMobileComponent>;
  let mockItems: InfMenuItem[] = [];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        MegaMenuMobileComponent,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [
        TranslateService,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MegaMenuMobileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    mockItems = [];
    fixture.componentInstance.model.set([]);
    fixture.detectChanges();
  });

  it('should create MegaMenuMobileComponent', () => {
    expect(component).toBeTruthy();
  });
  describe('classPrefix attribute', () => {
    it('should render <inf-nav> with the given "classPrefix" attribute', () => {
      // Arrange
      const infNavElement: HTMLElement =
        fixture.nativeElement.querySelector('inf-nav');

      // Act
      const expectedClassPrefix = 'mega-menu-mobile';
      expect(infNavElement.getAttribute('classPrefix')).toBe(
        expectedClassPrefix,
      );
    });
  });

  describe('required model input', () => {
    it('should render the "model()" signal when items are provided', () => {
      // Arrange
      mockItems = [{ label: 'item1' }, { label: 'item2' }];

      // Act
      fixture.componentInstance.model.set(mockItems);
      fixture.detectChanges();

      // Assert
      expect(component.model()).toEqual(mockItems);
    });

    it('should render the "model()" signal when items are an empty array', () => {
      // Arrange
      mockItems = [];

      // Act
      fixture.componentInstance.model.set(mockItems);
      fixture.detectChanges();

      // Assert
      expect(component.model()).toEqual([]);
    });
  });
  describe('Rendering "isOpen"', () => {
    it('should apply "is-open" class when "visible" is true', () => {
      // Arrange
      component.visible.set(true);

      // Act
      fixture.detectChanges();

      // Assert
      const hostElement = fixture.debugElement.nativeElement;
      expect(hostElement.classList.contains('is-open')).toBe(true);
    });
    it('should not apply "is-open" class when "visible" is false', () => {
      // Arrange
      component.visible.set(false);

      // Act
      fixture.detectChanges();

      // Assert
      const hostElement = fixture.debugElement.nativeElement;
      expect(hostElement.classList.contains('is-open')).toBe(false);
    });
  });

  describe('effect for isInputSearch', () => {
    it('should update "isInputSearch" based on "searchTerm" values', () => {
      // Arrange
      const testSearchTermCases = [
        {
          title: 'searchTerm is a no-emtpy value',
          value: 'test',
          expected: true,
        },
        { title: 'searchTerm is an emtpy value', value: '', expected: true },
        { title: 'searchTerm is null', value: null, expected: false },
        { title: 'searchTerm is undefined', value: undefined, expected: false },
      ];

      testSearchTermCases.forEach(({ title, value, expected }) => {
        // Act
        fixture.componentRef.setInput('searchTerm', value);
        fixture.detectChanges();

        try {
          // Assert
          expect(component.isInputSearch).toBe(expected);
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

  describe('hideItem method', () => {
    it('should maintain "visibility" and emit "onHideItem" when "hideItem()" is called with sub-items', () => {
      // Arrange
      const mockHideEvent: HideMenuEvent = {
        item: { label: 'Item 1', items: [{ label: 'Sub-item 1' }] },
        event: new MouseEvent('click'),
      };
      fixture.componentInstance.visible.set(true);
      fixture.detectChanges();
      const onHideEmitSpy = jest.spyOn(component.onHideItem, 'emit');

      // Act
      component.hideItem(mockHideEvent);
      fixture.detectChanges();

      // Assert
      expect(onHideEmitSpy).toHaveBeenCalledWith(mockHideEvent);
      expect(component.visible()).toBe(true);
    });
    it('should set "visible" to false and emit "onHideItem" when "hideItem()" is called with an empty-array for "sub-items"', () => {
      // Arrange
      const mockHideEvent: HideMenuEvent = {
        item: { label: 'Item 1', items: [] },
        event: new MouseEvent('click'),
      };

      fixture.componentInstance.visible.set(true);
      fixture.detectChanges();
      const onHideEmitSpy = jest.spyOn(component.onHideItem, 'emit');

      // Act
      component.hideItem(mockHideEvent);
      fixture.detectChanges();

      // Assert
      expect(onHideEmitSpy).toHaveBeenCalledWith(mockHideEvent);
      expect(component.visible()).toBe(false);
    });
    it('should set "visible" to false and emit "onHideItem" when "hideItem()" is called with an "item" that is null', () => {
      // Arrange
      const mockHideEvent: HideMenuEvent = {
        item: null,
        event: new MouseEvent('click'),
      };
      fixture.componentRef.setInput('visible', true);
      fixture.detectChanges();
      const onHideEmitSpy = jest.spyOn(component.onHideItem, 'emit');

      // Act
      component.hideItem(mockHideEvent);
      fixture.detectChanges();

      // Assert
      expect(onHideEmitSpy).toHaveBeenCalledWith(mockHideEvent);
      expect(component.visible()).toBe(false);
    });

    it('should set "visible" to false and emit "onHideItem" when "hideItem()" is called with an "item" that is undefined', () => {
      // Arrange
      const mockHideEvent: HideMenuEvent = {
        item: undefined,
        event: new MouseEvent('click'),
      };
      fixture.componentRef.setInput('visible', true);
      fixture.detectChanges();
      const onHideEmitSpy = jest.spyOn(component.onHideItem, 'emit');

      // Act
      component.hideItem(mockHideEvent);
      fixture.detectChanges();

      // Assert
      expect(onHideEmitSpy).toHaveBeenCalledWith(mockHideEvent);
      expect(component.visible()).toBe(false);
    });
  });
});
