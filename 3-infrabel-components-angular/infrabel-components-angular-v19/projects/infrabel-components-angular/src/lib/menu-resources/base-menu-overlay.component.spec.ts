import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BaseMenuOverlayComponent } from './base-menu-overlay.component';
import { OverlayMenuState } from './overlay-menu-state';
import { BaseMenuComponent } from './base-menu.component';
import { KeydownEvent } from './models';
import { Subject } from 'rxjs';
import { MenuState } from './menu-state';

describe('BaseMenuOverlayComponent', () => {
  let component: BaseMenuOverlayComponent;
  let fixture: ComponentFixture<BaseMenuOverlayComponent>;
  let mockMenuState: any;

  const triggerElementMock = document.createElement(
    'button',
  ) as HTMLButtonElement;

  beforeEach(async () => {
    mockMenuState = {
      toggle$: new Subject<any>(),
      processItems: (items: any[]) => items.map((item) => ({ ...item })),
      unbindOutsideClickListener: jest.fn(),
      bindOutsideClickListener: jest.fn(),
      bindResizeListener: jest.fn(),
      unbindResizeListener: jest.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [BaseMenuOverlayComponent, BaseMenuComponent],
      providers: [
        OverlayMenuState,
        { provide: MenuState, useValue: mockMenuState },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BaseMenuOverlayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    // @ts-ignore
    component.overlaySubscription = component.menuState.subscribeToOverlay();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('should create BaseMenuOverlayComponent', () => {
    expect(component).toBeTruthy();
  });

  describe('keydown method', () => {
    it('should put the focus on the "trigger" when event.key is "Escape"', () => {
      // Arrange
      const mockBtnFocus = { focus: jest.fn() };
      const keydownEvent: KeydownEvent = {
        event: new KeyboardEvent('keydown', { key: 'Escape' }),
        btn: mockBtnFocus as any,
      };

      const triggerFocusSpy = jest.spyOn(triggerElementMock, 'focus');
      const spyHide = jest.spyOn(component, 'hideItem');

      // Act
      component.trigger = triggerElementMock;
      component.keydown(keydownEvent);

      // Assert
      expect(spyHide).toHaveBeenCalledWith(keydownEvent.event);
      expect(mockBtnFocus.focus).toBeDefined();
      expect(mockBtnFocus.focus).toHaveBeenCalled();

      expect(triggerFocusSpy).toHaveBeenCalled();
    });
    it('should not call "focus on the trigger" or "hideItem()" when event.key is not "Escape"', () => {
      // Arrange
      const keydownEvent: KeydownEvent = {
        event: new KeyboardEvent('keydown', { key: 'Enter' }),
        btn: null,
      };
      const mockBtnFocus = { focus: jest.fn() };
      const triggerFocusSpy = jest.spyOn(triggerElementMock, 'focus');
      const hideItemSpy = jest.spyOn(component, 'hideItem');

      // Act
      component.keydown(keydownEvent);

      // Assert
      expect(mockBtnFocus.focus).not.toHaveBeenCalled();
      expect(triggerFocusSpy).not.toHaveBeenCalled();
      expect(hideItemSpy).not.toHaveBeenCalled();
    });
  });

  describe('effect activeItem', () => {
    it('should handle when "activeItem" returns no-empty value', () => {
      // Arrange
      const bindOutsideClickListenerSpy = jest
        .spyOn(component.menuState, 'bindOutsideClickListener')
        .mockReturnValue();

      const bindResizeListenerSpy = jest
        .spyOn(component.menuState, 'bindResizeListener')
        .mockReturnValue();
      const unbindOutsideClickListenerSpy = jest
        .spyOn(component.menuState, 'unbindOutsideClickListener')
        .mockReturnValue();

      const unbindResizeListenerSpy = jest
        .spyOn(component.menuState, 'unbindResizeListener')
        .mockReturnValue();

      // @ts-ignore
      component.activeItem.set('bla');

      // Act
      fixture.detectChanges();

      // Assert
      expect(bindOutsideClickListenerSpy).toHaveBeenCalled();
      expect(bindResizeListenerSpy).toHaveBeenCalled();
      expect(unbindOutsideClickListenerSpy).not.toHaveBeenCalled();
      expect(unbindResizeListenerSpy).not.toHaveBeenCalled();
    });
    it('should handle when "activeItem" returns empty value', () => {
      // Arrange
      const bindOutsideClickListenerSpy = jest
        .spyOn(component.menuState, 'bindOutsideClickListener')
        .mockReturnValue();

      const bindResizeListenerSpy = jest
        .spyOn(component.menuState, 'bindResizeListener')
        .mockReturnValue();
      const unbindOutsideClickListenerSpy = jest
        .spyOn(component.menuState, 'unbindOutsideClickListener')
        .mockReturnValue();

      const unbindResizeListenerSpy = jest
        .spyOn(component.menuState, 'unbindResizeListener')
        .mockReturnValue();

      // @ts-ignore
      component.activeItem.set('');

      // Act
      fixture.detectChanges();

      // Assert
      expect(bindOutsideClickListenerSpy).not.toHaveBeenCalled();
      expect(bindResizeListenerSpy).not.toHaveBeenCalled();
      expect(unbindOutsideClickListenerSpy).toHaveBeenCalled();
      expect(unbindResizeListenerSpy).toHaveBeenCalled();
    });
  });
});
