import { TestBed } from '@angular/core/testing';
import { OverlayPanel } from 'primeng/overlaypanel';
import { OverlayMenuState } from './overlay-menu-state';
import { BehaviorSubject, Subject } from 'rxjs';
import { DestroyRef, PLATFORM_ID } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { MenuState } from './menu-state';

describe('OverlayMenuState', () => {
  let overlayMenuState: OverlayMenuState;
  let onShowSubject: Subject<void>;
  let mockDestroyRef: DestroyRef;
  let mockPlatformId: string;
  let mockDocument: Document;

  let menuStateStub: Partial<MenuState>;

  function createMockOverlay(container: HTMLElement): OverlayPanel {
    return {
      onShow: {
        pipe: jest.fn().mockReturnValue(onShowSubject.asObservable()),
      },
      container,
      toggle: jest.fn(),
    } as unknown as OverlayPanel;
  }

  beforeEach(() => {
    menuStateStub = {
      toggle$: new BehaviorSubject(null),
      processItems: (items: any[]) => items.map((item) => ({ ...item })),
    };
    mockDocument = document;
    mockPlatformId = 'browser';
    mockDestroyRef = {
      onDestroy: jest.fn((callback) => {
        callback();
      }),
    } as unknown as DestroyRef;

    TestBed.configureTestingModule({
      providers: [
        OverlayMenuState,
        { provide: DOCUMENT, useValue: mockDocument },
        { provide: PLATFORM_ID, useValue: mockPlatformId },
        { provide: DestroyRef, useValue: mockDestroyRef },
        { provide: MenuState, useValue: menuStateStub },
      ],
    });

    onShowSubject = new Subject<void>();
    overlayMenuState = TestBed.inject(OverlayMenuState);
  });
  afterEach(() => {
    jest.clearAllMocks(); // Clear all mocks to ensure no interference between tests
  });

  describe('subscribeToOverlay method', () => {
    it('should focus on the first focusable element when overlay is shown', () => {
      // Arrange
      const mockContainer = document.createElement('div');
      const mockOverlay = createMockOverlay(mockContainer);

      const focusableElement = document.createElement('button');
      mockContainer.appendChild(focusableElement);
      const focusableElementSpy = jest.spyOn(focusableElement, 'focus');

      // Act
      overlayMenuState.subscribeToOverlay(mockOverlay);
      onShowSubject.next();

      // Assert
      expect(focusableElementSpy).toHaveBeenCalled();
    });

    it('should focus on the first focusable element when overlay is shown and there are multiple focusable elements', () => {
      // Arrange
      const mockContainer = document.createElement('div');
      const mockOverlay = createMockOverlay(mockContainer);

      const focusableElement1 = document.createElement('button');
      const focusableElement2 = document.createElement('input');

      mockContainer.appendChild(focusableElement1);
      mockContainer.appendChild(focusableElement2);

      const focusableElementSpy1 = jest.spyOn(focusableElement1, 'focus');
      const focusableElementSpy2 = jest.spyOn(focusableElement2, 'focus');

      // Act
      overlayMenuState.subscribeToOverlay(mockOverlay);
      onShowSubject.next();

      // Assert
      expect(focusableElementSpy1).toHaveBeenCalled();
      expect(focusableElementSpy2).not.toHaveBeenCalled();
    });

    it('should not focus on any element when overlay is shown with non-focusable elements', () => {
      // Arrange
      const mockContainer = document.createElement('div');
      const mockOverlay = createMockOverlay(mockContainer);

      const nonFocusableElement1 = document.createElement('div');
      nonFocusableElement1.textContent = 'Non focusable 1';
      const nonFocusableElement2 = document.createElement('span');
      nonFocusableElement2.textContent = 'Non focusable 2';

      mockOverlay.container.appendChild(nonFocusableElement1);
      mockOverlay.container.appendChild(nonFocusableElement2);

      const focusableElementSpy1 = jest.spyOn(nonFocusableElement1, 'focus');
      const focusableElementSpy2 = jest.spyOn(nonFocusableElement2, 'focus');

      // Act
      overlayMenuState.subscribeToOverlay(mockOverlay);
      onShowSubject.next();

      // Assert
      expect(focusableElementSpy1).not.toHaveBeenCalled();
      expect(focusableElementSpy2).not.toHaveBeenCalled();
    });
  });

  describe('toggleOverlay method', () => {
    it('should toggle the overlay when triggered by a <button>', () => {
      // Arrange
      const mockMouseEvent = new MouseEvent('click');
      const mockButton = document.createElement('button');
      const mockOverlay = createMockOverlay(document.createElement('div'));

      // Act
      overlayMenuState.toggleOverlay(mockMouseEvent, mockButton, mockOverlay);

      // Assert
      expect(mockOverlay.toggle).toHaveBeenCalledWith(
        mockMouseEvent,
        mockButton,
      );
    });

    it('should toggle the overlay when triggered by a <p-button> containing a <button>', () => {
      // Arrange
      const mockMouseEvent = new MouseEvent('click');
      const mockPButton = document.createElement('p-button');
      const mockInnerButton = document.createElement('button');
      mockPButton.appendChild(mockInnerButton);
      const mockOverlay = createMockOverlay(document.createElement('div'));

      // Act
      overlayMenuState.toggleOverlay(mockMouseEvent, mockPButton, mockOverlay);

      // Asserts
      // No trigger on <p-button>
      expect(mockOverlay.toggle).not.toHaveBeenCalledWith(
        mockMouseEvent,
        mockPButton,
      );
      // trigger on the inner <button>
      expect(mockOverlay.toggle).toHaveBeenCalledWith(
        mockMouseEvent,
        mockInnerButton,
      );
    });

    it('should toggle the overlay when triggered by a non focusable <div>', () => {
      // Arrange
      const mockMouseEvent = new MouseEvent('click');
      const mockDiv = document.createElement('div');
      const mockOverlay = createMockOverlay(document.createElement('div'));

      // Act
      overlayMenuState.toggleOverlay(mockMouseEvent, mockDiv, mockOverlay);

      // Assert
      expect(mockOverlay.toggle).toHaveBeenCalledWith(mockMouseEvent, mockDiv);
    });
  });
});

