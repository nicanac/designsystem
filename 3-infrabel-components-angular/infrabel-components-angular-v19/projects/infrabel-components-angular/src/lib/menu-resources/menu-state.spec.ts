import { MenuState } from './menu-state';
import { ElementRef } from '@angular/core';

describe('MenuState class', () => {
  let menuState: MenuState;
  let mockDocument: Partial<Document>;
  let mockPlatformId: string;

  beforeEach(() => {
    mockDocument = document;
    mockPlatformId = 'browser';
    menuState = new MenuState(mockDocument as Document, mockPlatformId);
  });
  afterEach(() => {
    jest.clearAllMocks(); // Clear all mocks to ensure no interference between tests

    menuState.unbindOutsideClickListener();
    menuState.unbindResizeListener();
  });

  describe('ProcessedItems method', () => {
    it('should process menu items and return a non-null array with the correct length when given a list of items', () => {
      const items = [
        {
          label: 'Item without Id',
        },
        {
          id: '1',
          label: 'Item with sub-items',
          url: 'http://example1.com',
          RouterLink: '/exampleRoute1',
          items: [
            { id: '1.1', label: 'Subitem 1.1' },
            { id: '1.2', label: 'Subitem 1.2' },
          ],
        },
        {
          id: '2',
          label: 'Item 2',
          url: 'http://example2.com',
          RouterLink: '/exampleRoute2',
        },
      ];

      const processedItems = menuState.processItems(items);
      expect(processedItems).not.toBeNull();
      expect(processedItems.length).toBe(3);
    });

    it('should generate a unique "Id" for items when item Id field is not provided', () => {
      const items = [{ label: 'Item without Id' }];

      const processedItems = menuState.processItems(items);

      expect(processedItems[0].id).toBeDefined();
      expect(processedItems[0].id).not.toEqual('');
    });

    it('should generate a unique "Id" for items when the item Id field is empty', () => {
      const items = [
        {
          id: '',
          label: 'Item without Id',
        },
      ];

      const processedItems = menuState.processItems(items);

      expect(processedItems[0].id).toBeDefined();
      expect(processedItems[0].id).not.toEqual('');
    });

    it('should set the "parent and level fields" correctly for multiple top-level items when processing multiple top-level menu items', () => {
      const items = [
        { id: '1', label: 'Item 1' },
        { id: '2', label: 'Item 2' },
      ];

      const processedItems = menuState.processItems(items);

      expect(processedItems[0].level).toBe(0);
      expect(processedItems[0].parent).toEqual({});
      expect(processedItems[1].level).toBe(0);
      expect(processedItems[1].parent).toEqual({});
    });

    it('should correctly set the "parent field" for nested menu items when subItems are provided', () => {
      const items = [
        {
          id: '1',
          label: 'Item with sub-items',
          url: 'http://example1.com',
          RouterLink: '/example-route1',
          items: [
            { id: '1.1', label: 'Subitem 1.1' },
            { id: '1.2', label: 'Subitem 1.2' },
          ],
        },
      ];

      const processedItems = menuState.processItems(items);

      expect(processedItems[0].items[0].parent).toBe(processedItems[0]);
      expect(processedItems[0].items[1].parent).toBe(processedItems[0]);
    });

    it('should correctly set the "level field" for nested menu items when subItems are provided', () => {
      const items = [
        { id: '1', items: [{ id: '1-1', items: [{ id: '1-1-1' }] }] },
        { id: '1', items: [{ id: '1-1' }] },
      ];

      const processedItems = menuState.processItems(items);

      expect(processedItems.length).toBe(2);
      expect(processedItems[0].level).toBe(0);
      expect(processedItems[0].items[0].level).toBe(1);
      expect(processedItems[0].items[0].items[0].level).toBe(2);
    });
  });

  describe('bindOutsideClickListener method', () => {
    it('should toggle menu when clicked outside', () => {
      // Arrange
      const mockEl: ElementRef = {
        nativeElement: document.createElement('div'),
      };
      const mockTrigger: HTMLElement = document.createElement('button');

      // Act
      menuState.bindOutsideClickListener(mockEl, mockTrigger);
      const spyToggleNext = jest.spyOn(menuState['toggle$'], 'next');
      const clickEvent = new MouseEvent('click', { bubbles: true });
      document.body.dispatchEvent(clickEvent);

      // Assert
      expect(spyToggleNext).toHaveBeenCalled();
      expect(spyToggleNext).toHaveBeenCalledWith(clickEvent);
    });

    it('should not toggle menu when clicked inside the element or its trigger', () => {
      // Arrange
      const mockEl: ElementRef = {
        nativeElement: document.createElement('div'),
      };
      const mockTrigger: HTMLElement = document.createElement('button');

      // Act
      menuState.bindOutsideClickListener(mockEl, mockTrigger);
      const spyToggleNext = jest.spyOn(menuState['toggle$'], 'next');
      mockEl.nativeElement.dispatchEvent(
        new MouseEvent('click', { bubbles: true }),
      );
      mockTrigger.dispatchEvent(new MouseEvent('click', { bubbles: true }));

      // Assert
      expect(spyToggleNext).not.toHaveBeenCalled();
    });
  });

  describe('unbindOutsideClickListener method', () => {
    it('should unsubscribe and clear outsideClickListener', () => {
      // Arrange
      const mockOutsideClickListener: any = {
        unsubscribe: jest.fn(),
      };
      menuState['outsideClickListener'] = mockOutsideClickListener;

      // Act
      menuState.unbindOutsideClickListener();

      // Assert
      expect(mockOutsideClickListener.unsubscribe).toHaveBeenCalled();
      expect(menuState['outsideClickListener']).toBeNull();
    });

    it('should not throw error if outsideClickListener is null', () => {
      // Arrange
      menuState['outsideClickListener'] = null;

      // Assert
      expect(() => {
        menuState.unbindOutsideClickListener();
      }).not.toThrow();
    });

    it('should not throw error if outsideClickListener is undefined', () => {
      // Arrange
      menuState['outsideClickListener'] = undefined;

      // Assert
      expect(() => {
        menuState.unbindOutsideClickListener();
      }).not.toThrow();
    });
  });
  describe('bindResizeListener method', () => {
    it('should subscribe to window resize events and debounce them when in browser platform', async () => {
      // Arrange
      const spyToggleNext = jest.spyOn(menuState['toggle$'], 'next');

      // Act
      menuState.bindResizeListener();

      const resizeEvent = new Event('resize');
      window.dispatchEvent(resizeEvent);
      await new Promise((resolve) => setTimeout(resolve, 350));

      // Assert
      expect(spyToggleNext).toHaveBeenCalled();
      expect(spyToggleNext).toHaveBeenCalledWith(resizeEvent);

      menuState.unbindResizeListener();
    });
    it('should not subscribe to resize events when not in browser platform', async () => {
      // Arrange
      const mockMenuState = new MenuState(mockDocument as Document, 'server');
      const spyToggleNext = jest.spyOn(mockMenuState['toggle$'], 'next');

      // Act
      mockMenuState.bindResizeListener();
      const resizeEvent = new Event('resize');
      window.dispatchEvent(resizeEvent);
      await new Promise((resolve) => setTimeout(resolve, 350));

      // Assert
      expect(spyToggleNext).not.toHaveBeenCalled();

      mockMenuState.unbindResizeListener();
    });

    it('should debounce multiple resize events into one emission', async () => {
      // Arrange
      const spyToggleNext = jest.spyOn(menuState['toggle$'], 'next');

      // Act
      menuState.bindResizeListener();
      const resizeEvent1 = new Event('resize');
      const resizeEvent2 = new Event('resize');
      window.dispatchEvent(resizeEvent1);
      window.dispatchEvent(resizeEvent2);
      await new Promise((resolve) => setTimeout(resolve, 350));

      // Assert
      expect(spyToggleNext).toHaveBeenCalledTimes(1);
      expect(spyToggleNext).toHaveBeenCalledWith(resizeEvent2);

      menuState.unbindResizeListener();
    });

    it('should subscribe to resize events only once when called multiple times', async () => {
      // Arrange
      const spyToggleNext = jest.spyOn(menuState['toggle$'], 'next');

      // Act
      menuState.bindResizeListener();
      menuState.bindResizeListener();
      const resizeEvent = new Event('resize');
      window.dispatchEvent(resizeEvent);
      await new Promise((resolve) => setTimeout(resolve, 350));

      // Assert
      expect(spyToggleNext).toHaveBeenCalledTimes(1);
      expect(spyToggleNext).toHaveBeenCalledWith(resizeEvent);

      // Clean up
      menuState.unbindResizeListener();
    });
  });

  describe('unbindResizeListener method', () => {
    it('should unsubscribe from window resize events', () => {
      // Arrange
      const mockResizeListener: any = {
        unsubscribe: jest.fn(),
      };
      menuState['resizeListener'] = mockResizeListener;

      // Act
      menuState.unbindResizeListener();

      // Assert
      expect(mockResizeListener.unsubscribe).toHaveBeenCalled();
      expect(menuState['resizeListener']).toBeNull();
    });

    it('should not throw error if resizeListener is null', () => {
      // Arrange
      menuState['resizeListener'] = null;

      // Assert
      expect(() => {
        menuState.unbindResizeListener();
      }).not.toThrow();
    });

    it('should not throw error if resizeListener is undefined', () => {
      // Arrange
      menuState['resizeListener'] = undefined;

      // Assert
      expect(() => {
        menuState.unbindResizeListener();
      }).not.toThrow();
    });
  });
});

