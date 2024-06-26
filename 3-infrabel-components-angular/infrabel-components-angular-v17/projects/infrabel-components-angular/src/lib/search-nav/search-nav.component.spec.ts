import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from '@ngx-translate/core';
import { SearchNavComponent } from './search-nav.component';
import { DebugElement } from '@angular/core';

describe('SearchNavComponent', () => {
  let component: SearchNavComponent;
  let fixture: ComponentFixture<SearchNavComponent>;

  const byCss = (
    selector: string,
    searchIn: DebugElement = fixture.debugElement,
  ) => searchIn.query(By.css(selector));

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        SearchNavComponent,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SearchNavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create SearchNavComponent', () => {
    expect(component).toBeTruthy();
  });

  describe('input element', () => {
    it('should call onInput() and update "termModel" value when input value changes', () => {
      // Arrange
      const inputElement = byCss('input');
      inputElement.nativeElement.value = 'updated term';
      jest.spyOn(component, 'onInput');

      // Act
      inputElement.nativeElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      // Assert
      const expectedValue = 'updated term';
      expect(component.onInput).toHaveBeenCalled();
      expect(component.termModel).toBe(expectedValue);
    });
    it('should update the modelSignal "term" when input value changes', () => {
      // Arrange
      const inputElement = byCss('input');
      inputElement.nativeElement.value = 'updated term';

      // Act
      inputElement.nativeElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      // Assert
      const expectedValue = 'updated term';
      expect(component.term()).toBe(expectedValue);
    });
  });

  describe('reset button', () => {
    it('should render or not "reset button" for various value of "termModel"', () => {
      // Arrange
      const termModelCases = [
        { title: 'termModel is not empty', termModel: 'test', expected: true },
        { title: 'termModel is empty', termModel: '', expected: false },
        {
          title: 'termModel is undefined',
          termModel: undefined,
          expected: false,
        },
        { title: 'termModel is null', termModel: null, expected: false },
      ];

      termModelCases.forEach(({ title, termModel, expected }) => {
        // Act
        component.termModel = termModel;
        fixture.detectChanges();
        const resetButtonElement = byCss('p-button');

        // Assert
        try {
          expect(!!resetButtonElement).toBe(expected);
        } catch (error) {
          throw new Error(
            `Test failed for case: ${title}.\n${
              error instanceof Error ? error.message : error
            }`,
          );
        }
      });
    });
    it('should call "reset()" and the nested method "onInput()" when "reset button" is clicked', () => {
      // Arrange
      component.termModel = 'test';
      jest.spyOn(component, 'reset');
      jest.spyOn(component, 'onInput');

      // Act
      fixture.detectChanges();
      const resetButtonElement = byCss('p-button');
      resetButtonElement.triggerEventHandler('click', null);

      // Assert
      expect(component.reset).toHaveBeenCalled();
      expect(component.onInput).toHaveBeenCalled();
    });

    it('should reset "termModel" when "reset button" is clicked', () => {
      // Arrange
      component.termModel = 'test';

      // Act
      fixture.detectChanges();
      component.reset();

      // Assert
      const expectedEmptyValue = '';
      expect(component.termModel).toBe(expectedEmptyValue);
    });
  });
});
