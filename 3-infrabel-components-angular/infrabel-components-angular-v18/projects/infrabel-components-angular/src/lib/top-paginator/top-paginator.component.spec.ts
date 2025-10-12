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

    it('should call onInputPageChange on Enter key', () => {
      const spy = jest.spyOn(component, 'onInputPageChange');
      const input = fqs('input[type="number"]') as HTMLInputElement;

      const event = new KeyboardEvent('keyup', { key: 'Enter' });
      Object.defineProperty(event, 'target', { value: input });
      input.dispatchEvent(event);

      expect(spy).toHaveBeenCalled();
    });

    it('should call onInputPageChange on blur', () => {
      const spy = jest.spyOn(component, 'onInputPageChange');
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
      component.currentPage = 1;
      component.goToPage(0);
      expect(component.currentPage).toBe(1);
    });

    it('should not go above total pages', () => {
      component.totalPages = 10;
      component.currentPage = 10;
      component.goToPage(11);
      expect(component.currentPage).toBe(10);
    });
  });

  describe('onInputPageChange method', () => {
    it('should not change page for invalid input', () => {
      component.currentPage = 5;
      const event = { target: { value: 'abc' } } as any;
      component.onInputPageChange(event);
      expect(component.currentPage).toBe(5);
    });

    it('should clamp to minimum page', () => {
      const event = { target: { value: '0' } } as any;
      component.onInputPageChange(event);
      expect(component.currentPage).toBe(1);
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
