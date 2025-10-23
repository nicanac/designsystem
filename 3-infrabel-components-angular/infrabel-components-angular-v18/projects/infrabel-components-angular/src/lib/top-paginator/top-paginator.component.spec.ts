import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TopPaginatorComponent } from './top-paginator.component';

describe('PaginatorComponent', () => {
  let component: TopPaginatorComponent;
  let fixture: ComponentFixture<TopPaginatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopPaginatorComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TopPaginatorComponent);
    component = fixture.componentInstance;

    component.currentPage = 1;
    component.totalPages = 10;
    component.disabled = false;

    fixture.detectChanges();
  });

  afterEach(() => {
    jest.clearAllMocks();
    fixture.destroy();
  });

  const fqs = (selector: string): HTMLElement =>
    fixture.nativeElement.querySelector(selector);

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Previous Button', () => {
    it('should be disabled on first page', () => {
      component.currentPage = 1;
      fixture.detectChanges();

      const prevButton = fqs('.p-paginator-prev') as HTMLButtonElement;
      expect(prevButton.disabled).toBeTruthy();
      expect(component.isPreviousDisabled).toBeTruthy();
    });

    it('should be enabled when not on first page', () => {
      component.currentPage = 5;
      fixture.detectChanges();

      const prevButton = fqs('.p-paginator-prev') as HTMLButtonElement;
      expect(prevButton.disabled).toBeFalsy();
      expect(component.isPreviousDisabled).toBeFalsy();
    });

    it('should navigate to previous page on click', () => {
      component.currentPage = 5;
      const spy = jest.spyOn(component, 'goToPage');
      fixture.detectChanges();

      const prevButton = fqs('.p-paginator-prev') as HTMLButtonElement;
      prevButton.click();

      expect(spy).toHaveBeenCalledWith(4);
    });
  });

  describe('Next Button', () => {
    it('should be disabled on last page', () => {
      component.currentPage = 10;
      component.totalPages = 10;
      fixture.detectChanges();

      const nextButton = fqs('.p-paginator-next') as HTMLButtonElement;

      expect(nextButton.disabled).toBeTruthy();
      expect(component.isNextDisabled).toBeTruthy();
    });

    it('should be enabled when not on last page', () => {
      component.currentPage = 5;
      component.totalPages = 10;
      fixture.detectChanges();

      const nextButton = fqs('.p-paginator-next') as HTMLButtonElement;
      expect(nextButton.disabled).toBeFalsy();
      expect(component.isNextDisabled).toBeFalsy();
    });

    it('should navigate to next page on click', () => {
      component.currentPage = 5;
      const spy = jest.spyOn(component, 'goToPage');
      fixture.detectChanges();

      const nextButton = fqs('.p-paginator-next') as HTMLButtonElement;
      nextButton.click();

      expect(spy).toHaveBeenCalledWith(6);
    });
  });

  describe('Page Input', () => {
    it('should display current page value', () => {
      component.currentPage = 5;
      fixture.detectChanges();

      const input = fqs('input[type="number"]') as HTMLInputElement;
      expect(input.value).toBe('5');
    });

    it('should have correct min and max attributes', () => {
      component.totalPages = 20;
      fixture.detectChanges();

      const input = fqs('input[type="number"]') as HTMLInputElement;
      expect(input.min).toBe('1');
      expect(input.max).toBe('20');
    });

    it('should be disabled when component is disabled', () => {
      component.disabled = true;
      fixture.detectChanges();

      const input = fqs('input[type="number"]') as HTMLInputElement;
      expect(input.disabled).toBeTruthy();
    });

    it('should call handlePageInputChange on Enter key', () => {
      const spy = jest.spyOn(component, 'handlePageInputChange');
      const input = fqs('input[type="number"]') as HTMLInputElement;

      const event = new KeyboardEvent('keyup', { key: 'Enter' });
      Object.defineProperty(event, 'target', { value: input });
      input.dispatchEvent(event);

      expect(spy).toHaveBeenCalled();
    });

    it('should call handlePageInputChange on blur', () => {
      const spy = jest.spyOn(component, 'handlePageInputChange');
      const input = fqs('input[type="number"]') as HTMLInputElement;

      const event = new Event('blur');
      Object.defineProperty(event, 'target', { value: input });
      input.dispatchEvent(event);

      expect(spy).toHaveBeenCalled();
    });
  });

  describe('Total Pages Display', () => {
    it('should display total pages correctly', () => {
      component.totalPages = 25;
      fixture.detectChanges();

      const span = fqs('.paginator-input-container span');
      expect(span.textContent).toBe('/ 25');
    });
  });

  describe('goToPage method', () => {
    it('should not go below page 1', () => {
      const spy = jest.spyOn(component.pageChange, 'emit');
      component.goToPage(0);
      expect(spy).not.toHaveBeenCalled();
      expect(component.hasInputError).toBeTruthy();
    });

    it('should not go above total pages', () => {
      component.totalPages = 10;
      const spy = jest.spyOn(component.pageChange, 'emit');
      component.goToPage(11);
      expect(spy).not.toHaveBeenCalled();
      expect(component.hasInputError).toBeTruthy();
    });

    it('should emit page change for valid page numbers', () => {
      const spy = jest.spyOn(component.pageChange, 'emit');
      component.goToPage(5);
      expect(spy).toHaveBeenCalledWith(5);
      expect(component.hasInputError).toBeFalsy();
    });

    it('should not emit when disabled', () => {
      component.disabled = true;
      const spy = jest.spyOn(component.pageChange, 'emit');
      component.goToPage(5);
      expect(spy).not.toHaveBeenCalled();
    });

    it('should clear error state after 3 seconds', (done) => {
      component.goToPage(0);
      expect(component.hasInputError).toBeTruthy();

      setTimeout(() => {
        expect(component.hasInputError).toBeFalsy();
        done();
      }, 3100);
    });
  });

  describe('handlePageInputChange method', () => {
    it('should not change page for invalid numeric input', () => {
      const spy = jest.spyOn(component.pageChange, 'emit');
      const event = { target: { value: 'abc' } } as any;
      component.handlePageInputChange(event);
      expect(spy).not.toHaveBeenCalled();
      expect(component.hasInputError).toBeTruthy();
    });

    it('should handle empty input gracefully', () => {
      const mockInput = { value: '  ', target: { value: '  ' } } as any;
      const spy = jest.spyOn(component.pageChange, 'emit');
      component.handlePageInputChange(mockInput);
      expect(spy).not.toHaveBeenCalled();
      expect(mockInput.value).toBe('1'); // Should reset to current page
    });

    it('should handle page number exceeding total pages', () => {
      component.totalPages = 10;
      const mockInput = { value: '15', target: { value: '15' } } as any;
      const spy = jest.spyOn(component.pageChange, 'emit');
      component.handlePageInputChange(mockInput);
      expect(spy).not.toHaveBeenCalled();
      expect(component.hasInputError).toBeTruthy();
      expect(mockInput.value).toBe('1'); // Should reset to current page
    });

    it('should navigate to valid page number', () => {
      const mockInput = { target: { value: '5' } } as any;
      const spy = jest.spyOn(component.pageChange, 'emit');
      component.handlePageInputChange(mockInput);
      expect(spy).toHaveBeenCalledWith(5);
      expect(component.hasInputError).toBeFalsy();
    });

    it('should handle zero page number', () => {
      const mockInput = { value: '0', target: { value: '0' } } as any;
      const spy = jest.spyOn(component.pageChange, 'emit');
      component.handlePageInputChange(mockInput);
      expect(spy).not.toHaveBeenCalled();
      expect(component.hasInputError).toBeTruthy();
      expect(mockInput.value).toBe('1'); // Should reset to current page
    });

    it('should clear error state after 3 seconds for invalid input', (done) => {
      const event = { target: { value: 'abc' } } as any;
      component.handlePageInputChange(event);
      expect(component.hasInputError).toBeTruthy();

      setTimeout(() => {
        expect(component.hasInputError).toBeFalsy();
        done();
      }, 3100);
    });
  });

  describe('onInputPageChange method', () => {
    it('should not change page for invalid input', () => {
      component.currentPage = 5;
      const event = { target: { value: 'abc' } } as any;
      component.handlePageInputChange(event);
      expect(component.currentPage).toBe(5);
    });

    it('should clamp to minimum page', () => {
      const event = { target: { value: '0' } } as any;
      component.handlePageInputChange(event);
      expect(component.currentPage).toBe(1);
    });
  });

  describe('Edge Cases and Invalid Inputs', () => {
    it('should handle first page navigation', () => {
      component.currentPage = 1;
      const spy = jest.spyOn(component.pageChange, 'emit');
      component.goToPage(1);
      expect(spy).toHaveBeenCalledWith(1);
    });

    it('should handle last page navigation', () => {
      component.currentPage = 10;
      component.totalPages = 10;
      const spy = jest.spyOn(component.pageChange, 'emit');
      component.goToPage(10);
      expect(spy).toHaveBeenCalledWith(10);
    });

    it('should handle non-integer input', () => {
      const mockInput = { value: '3.5', target: { value: '3.5' } } as any;
      const spy = jest.spyOn(component.pageChange, 'emit');
      component.handlePageInputChange(mockInput);
      expect(spy).not.toHaveBeenCalled();
      expect(component.hasInputError).toBeTruthy();
    });

    it('should handle negative numbers', () => {
      const mockInput = { value: '-5', target: { value: '-5' } } as any;
      const spy = jest.spyOn(component.pageChange, 'emit');
      component.handlePageInputChange(mockInput);
      expect(spy).not.toHaveBeenCalled();
      expect(component.hasInputError).toBeTruthy();
    });

    it('should handle very large numbers', () => {
      component.totalPages = 10;
      const mockInput = { value: '999999', target: { value: '999999' } } as any;
      const spy = jest.spyOn(component.pageChange, 'emit');
      component.handlePageInputChange(mockInput);
      expect(spy).not.toHaveBeenCalled();
      expect(component.hasInputError).toBeTruthy();
    });

    it('should handle whitespace-only input', () => {
      const mockInput = { value: '   ', target: { value: '   ' } } as any;
      const spy = jest.spyOn(component.pageChange, 'emit');
      component.handlePageInputChange(mockInput);
      expect(spy).not.toHaveBeenCalled();
      expect(mockInput.value).toBe('1');
    });
  });

  describe('Error State Management', () => {
    it('should display error message for invalid input', () => {
      component.hasInputError = true;
      fixture.detectChanges();

      const errorMessage = fqs('.error-message');
      expect(errorMessage).toBeTruthy();
      expect(errorMessage.textContent?.trim()).toBe('Invalid page number');
    });

    it('should hide error message when hasInputError is false', () => {
      component.hasInputError = false;
      fixture.detectChanges();

      const errorMessage = fqs('.error-message');
      expect(errorMessage).toBeFalsy();
    });

    it('should add p-invalid class when hasInputError is true', () => {
      component.hasInputError = true;
      fixture.detectChanges();

      const inputElement = fqs('p-inputnumber');
      expect(inputElement.classList).toContain('p-invalid');
    });
  });

  describe('Accessibility', () => {
    it('should have proper aria-label for input field', () => {
      component.currentPage = 3;
      component.totalPages = 10;
      fixture.detectChanges();

      const input = fqs('input[type="number"]') as HTMLInputElement;
      expect(input.getAttribute('aria-label')).toBe(
        'Page number input, current page 3 of 10',
      );
    });

    it('should have error message with proper ARIA attributes', () => {
      component.hasInputError = true;
      fixture.detectChanges();

      const errorMessage = fqs('.error-message');
      expect(errorMessage.getAttribute('role')).toBe('alert');
      expect(errorMessage.getAttribute('aria-live')).toBe('polite');
    });
  });

  describe('Disabled state', () => {
    it('should disable all controls when disabled is true', () => {
      component.disabled = true;
      fixture.detectChanges();

      const prevButton = fqs('.p-paginator-prev') as HTMLButtonElement;
      const nextButton = fqs('.p-paginator-next') as HTMLButtonElement;
      const input = fqs('input[type="number"]') as HTMLInputElement;

      expect(prevButton.disabled).toBeTruthy();
      expect(nextButton.disabled).toBeTruthy();
      expect(input.disabled).toBeTruthy();
    });
  });
});

