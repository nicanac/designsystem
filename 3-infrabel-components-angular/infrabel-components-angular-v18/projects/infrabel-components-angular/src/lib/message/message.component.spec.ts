import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MessageComponent, MetaAction } from './message.component';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

describe('MessageComponent', () => {
  let component: MessageComponent;
  let fixture: ComponentFixture<MessageComponent>;

  const byCss = (selector: string, searchIn: DebugElement = fixture.debugElement) =>
    searchIn.query(By.css(selector));

  const byCssAll = (selector: string, searchIn: DebugElement = fixture.debugElement) =>
    searchIn.queryAll(By.css(selector));

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MessageComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('message', 'Test message');

    fixture.detectChanges();
  });

  afterEach(() => {
    jest.clearAllMocks();
    fixture.destroy();
  });

  it('should create MessageComponent', () => {
    expect(component).toBeTruthy();
  });

  describe('Required Input: message', () => {
    it('should display the message text', () => {
      // Arrange
      const testMessage = 'This is a test message';

      // Act
      fixture.componentRef.setInput('message', testMessage);
      fixture.detectChanges();

      // Assert
      const messageSpan = byCss('.flex-grow-1');
      expect(messageSpan.nativeElement.textContent.trim()).toBe(testMessage);
    });
  });

  describe('Input: type (severity)', () => {
    it('should handle different message types correctly', () => {
      // Arrange
      const testTypeCases = [
        { title: 'info type', type: 'info', expected: 'info' },
        { title: 'success type', type: 'success', expected: 'success' },
        { title: 'warn type', type: 'warn', expected: 'warn' },
        { title: 'error type', type: 'error', expected: 'error' },
      ];

      testTypeCases.forEach(({ title, type, expected }) => {
        // Act
        fixture.componentRef.setInput('type', type);
        fixture.detectChanges();

        // Assert
        const pMessages = byCss('p-messages');
        try {
          expect(pMessages.componentInstance.severity).toBe(expected);
        } catch (error) {
          throw new Error(
            `Test failed for case: ${title}.\n${
              error instanceof Error ? error.message : error
            }`,
          );
        }
      });
    });

    it('should default to "info" when type is not specified', () => {
      // Assert
      expect(component.type).toBe('info');
    });
  });

  describe('Input: showIcon', () => {
    it('should display icon when showIcon is true', () => {
      // Act
      fixture.componentRef.setInput('showIcon', true);
      fixture.detectChanges();

      // Assert
      const icon = byCss('.p-message-icon');
      expect(icon).toBeTruthy();
    });

    it('should hide icon when showIcon is false', () => {
      // Act
      fixture.componentRef.setInput('showIcon', false);
      fixture.detectChanges();

      // Assert
      const icon = byCss('.p-message-icon');
      expect(icon).toBeFalsy();
    });

    it('should default to true (icon visible by default)', () => {
      // Assert
      expect(component.showIcon).toBe(true);
    });
  });

  describe('Input: customIcon', () => {
    it('should use custom icon when provided', () => {
      // Arrange
      const customIconClass = 'fa fa-user';

      // Act
      fixture.componentRef.setInput('customIcon', customIconClass);
      fixture.detectChanges();

      // Assert
      expect(component.iconClass).toBe(customIconClass);
    });

    it('should use default icon when customIcon is not provided', () => {
      // Arrange
      fixture.componentRef.setInput('type', 'info');
      fixture.componentRef.setInput('customIcon', undefined);
      fixture.detectChanges();

      // Assert
      expect(component.iconClass).toBe('fa fa-info-circle');
    });
  });

  describe('Getter: iconClass', () => {
    it('should return correct icon class based on type', () => {
      // Arrange
      const testIconCases = [
        { type: 'info', expected: 'fa fa-info-circle' },
        { type: 'success', expected: 'fa fa-check-circle' },
        { type: 'warn', expected: 'fa fa-exclamation-triangle' },
        { type: 'error', expected: 'fa fa-times-circle' },
      ];

      testIconCases.forEach(({ type, expected }) => {
        // Act
        fixture.componentRef.setInput('type', type);
        fixture.detectChanges();

        // Assert
        try {
          expect(component.iconClass).toBe(expected);
        } catch (error) {
          throw new Error(
            `Test failed for type: ${type}.\n${
              error instanceof Error ? error.message : error
            }`,
          );
        }
      });
    });

    it('should prioritize customIcon over default icon', () => {
      // Arrange
      const customIcon = 'fa fa-heart';

      // Act
      fixture.componentRef.setInput('type', 'info');
      fixture.componentRef.setInput('customIcon', customIcon);
      fixture.detectChanges();

      // Assert
      expect(component.iconClass).toBe(customIcon);
    });
  });

  describe('Input: closable', () => {
    it('should display close button when closable is true', () => {
      // Act
      fixture.componentRef.setInput('closable', true);
      fixture.detectChanges();

      // Assert
      const closeButton = byCss('.p-message-close');
      expect(closeButton).toBeTruthy();
    });

    it('should hide close button when closable is false', () => {
      // Act
      fixture.componentRef.setInput('closable', false);
      fixture.detectChanges();

      // Assert
      const closeButton = byCss('.p-message-close');
      expect(closeButton).toBeFalsy();
    });

    it('should default to false (close button hidden by default)', () => {
      // Assert
      expect(component.closable).toBe(false);
    });
  });

  describe('Method: onClose', () => {
    it('should set isVisible to false when onClose is called', () => {
      // Arrange
      component.isVisible = true;

      // Act
      component.onClose();

      // Assert
      expect(component.isVisible).toBe(false);
    });

    it('should emit closed event when onClose is called', () => {
      // Arrange
      jest.spyOn(component.closed, 'emit');

      // Act
      component.onClose();

      // Assert
      expect(component.closed.emit).toHaveBeenCalled();
    });

    it('should hide message from DOM when close button is clicked', () => {
      // Arrange
      fixture.componentRef.setInput('closable', true);
      fixture.detectChanges();

      // Act
      const closeButton = byCss('.p-message-close');
      closeButton.nativeElement.click();
      fixture.detectChanges();

      // Assert
      const pMessages = byCss('p-messages');
      expect(pMessages).toBeFalsy();
    });
  });

  describe('Input: metaAction', () => {
    let mockAction: MetaAction;

    beforeEach(() => {
      mockAction = {
        label: 'Test Action',
        icon: 'fa fa-trash',
        iconPlacement: 'before',
        onClick: jest.fn(),
      };
    });

    it('should display metaAction button when metaAction is provided', () => {
      // Act
      fixture.componentRef.setInput('metaAction', mockAction);
      fixture.detectChanges();

      // Assert
      const actionButton = byCss('.ml-3.p-link');
      expect(actionButton).toBeTruthy();
    });

    it('should hide metaAction button when metaAction is not provided', () => {
      // Act
      fixture.componentRef.setInput('metaAction', undefined);
      fixture.detectChanges();

      // Assert
      const actionButton = byCss('.ml-3.p-link');
      expect(actionButton).toBeFalsy();
    });

    it('should display metaAction label correctly', () => {
      // Act
      fixture.componentRef.setInput('metaAction', mockAction);
      fixture.detectChanges();

      // Assert
      const actionButton = byCss('.ml-3.p-link');
      expect(actionButton.nativeElement.textContent).toContain('Test Action');
    });

    it('should display icon before label when iconPlacement is "before"', () => {
      // Arrange
      mockAction.iconPlacement = 'before';

      // Act
      fixture.componentRef.setInput('metaAction', mockAction);
      fixture.detectChanges();

      // Assert
      const icons = byCssAll('.ml-3.p-link i');
      const iconBefore = icons.find(icon =>
        icon.nativeElement.classList.contains('mr-1')
      );
      expect(iconBefore).toBeTruthy();
    });

    it('should display icon after label when iconPlacement is "after"', () => {
      // Arrange
      mockAction.iconPlacement = 'after';

      // Act
      fixture.componentRef.setInput('metaAction', mockAction);
      fixture.detectChanges();

      // Assert
      const icons = byCssAll('.ml-3.p-link i');
      const iconAfter = icons.find(icon =>
        icon.nativeElement.classList.contains('ml-1')
      );
      expect(iconAfter).toBeTruthy();
    });

    it('should call onClick function when metaAction button is clicked', () => {
      // Act
      fixture.componentRef.setInput('metaAction', mockAction);
      fixture.detectChanges();

      const actionButton = byCss('.ml-3.p-link');
      actionButton.nativeElement.click();

      // Assert
      expect(mockAction.onClick).toHaveBeenCalled();
    });

    it('should handle metaAction without icon', () => {
      // Arrange
      const actionWithoutIcon: MetaAction = {
        label: 'No Icon Action',
        onClick: jest.fn(),
      };

      // Act
      fixture.componentRef.setInput('metaAction', actionWithoutIcon);
      fixture.detectChanges();

      // Assert
      const actionButton = byCss('.ml-3.p-link');
      const icons = byCssAll('.ml-3.p-link i');
      expect(actionButton).toBeTruthy();
      expect(icons.length).toBe(0);
    });
  });

  describe('Component visibility', () => {
    it('should be visible by default', () => {
      // Assert
      expect(component.isVisible).toBe(true);
      const pMessages = byCss('p-messages');
      expect(pMessages).toBeTruthy();
    });

    it('should hide component when isVisible is false', () => {
      // Act
      component.isVisible = false;
      fixture.detectChanges();

      // Assert
      const pMessages = byCss('p-messages');
      expect(pMessages).toBeFalsy();
    });
  });

  describe('Complex scenarios', () => {
    it('should handle all features enabled together', () => {
      // Arrange
      const mockAction: MetaAction = {
        label: 'Delete',
        icon: 'fa fa-trash',
        iconPlacement: 'before',
        onClick: jest.fn(),
      };

      // Act
      fixture.componentRef.setInput('message', 'Complex message');
      fixture.componentRef.setInput('type', 'warn');
      fixture.componentRef.setInput('showIcon', true);
      fixture.componentRef.setInput('customIcon', 'fa fa-exclamation');
      fixture.componentRef.setInput('closable', true);
      fixture.componentRef.setInput('metaAction', mockAction);
      fixture.detectChanges();

      // Assert
      const icon = byCss('.p-message-icon');
      const closeButton = byCss('.p-message-close');
      const actionButton = byCss('.ml-3.p-link');

      expect(icon).toBeTruthy();
      expect(closeButton).toBeTruthy();
      expect(actionButton).toBeTruthy();
      expect(component.iconClass).toBe('fa fa-exclamation');
    });
  });
});
