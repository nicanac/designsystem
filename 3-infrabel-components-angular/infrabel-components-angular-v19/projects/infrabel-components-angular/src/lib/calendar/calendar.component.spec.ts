import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { CalendarComponent } from './calendar.component';
import {
  FormGroup,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  FormsModule,
} from '@angular/forms';
import { By } from '@angular/platform-browser';
import { Component } from '@angular/core';
import { CalendarModule } from 'primeng/calendar';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { getTranslocoModule } from '../test-utils';

@Component({
  selector: 'app-test',
  standalone: true,
  imports: [CalendarComponent, CalendarModule, FormsModule],
  template: `<inf-calendar
    name="infCal1"
    selectionMode="single"
    [(ngModel)]="infCal1Value"
  >
  </inf-calendar>`,
})
export class TestComponent {
  infCal1Value?: Date;
}

describe('CalendarComponent', () => {
  let component: CalendarComponent;
  let fixture: ComponentFixture<CalendarComponent>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        getTranslocoModule(),
        CalendarComponent,
        ReactiveFormsModule,
        FormsModule,
        OverlayPanelModule,
        NoopAnimationsModule,
      ],

      schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(CalendarComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);
    fixture.detectChanges();
  });

  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should forwardRef correctly', () => {
    const testFixture = TestBed.createComponent(TestComponent);
    const calendarElement = testFixture.debugElement.query(
      By.directive(CalendarComponent),
    );
    expect(calendarElement).not.toBeNull();
  });

  it('should initialize form model with initial form control dates', () => {
    const formGroup: FormGroup = formBuilder.group({
      dates: [[new Date(2024, 2, 10), new Date(2024, 2, 20)]],
    });
    component.formControl = formGroup.get('dates') as FormControl;
    component.ngOnInit();
    fixture.detectChanges();
    expect(component.selectedValue as Date[]).toEqual(
      formGroup.get('dates').value as Date[],
    );
  });

  it('should initialize form model with initial form control date', () => {
    const formGroup: FormGroup = formBuilder.group({
      departureDate: [new Date(2024, 2, 10)],
    });
    component.formControl = formGroup.get('departureDate') as FormControl;
    component.ngOnInit();
    fixture.detectChanges();
    expect(component.selectedValue as Date).toEqual(
      formGroup.get('departureDate').value as Date,
    );
  });

  it('should change inputStyleClass of span element', () => {
    const inputStyleClass = 'Primeng';
    component.inputStyleClass = inputStyleClass;
    const spanElement: HTMLElement = fqs('.p-input-icon-right');
    fixture.detectChanges();
    expect(spanElement.classList).toContain(inputStyleClass);
  });

  it('should emit on close event on onHide', () => {
    const closeSpy = jest.spyOn(component.onClose, 'emit');
    component.onHide(null);
    fixture.detectChanges();
    expect(closeSpy).toHaveBeenCalled();
  });

  it('should put focus to false on blur input field event', () => {
    const inputMaskEl = fixture.debugElement.query(By.css('input'));
    inputMaskEl.nativeElement.blur();
    fixture.detectChanges();
    expect(component.focus).toBeFalsy();
  });

  it('should put focus to true on focus input field event', () => {
    const inputMaskEl = fixture.debugElement.query(By.css('input'));
    inputMaskEl.nativeElement.focus();
    fixture.detectChanges();
    expect(component.focus).toBeTruthy();
  });

  it('should have an input placeholder', () => {
    const expected = 'test';
    component.placeholder = expected;
    expect(component.dateTimePlaceholder).toBe(expected);
  });

  it('should have a ranges default placeholder', () => {
    component.placeholder = '';
    component.selectionMode = 'range';
    expect(component.dateTimePlaceholder).toBe('29-10-2004 > 01-03-2022');
  });

  it('should have a single default placeholder', () => {
    component.placeholder = '';
    component.selectionMode = 'single';
    expect(component.dateTimePlaceholder).toBe('01-03-2022');
  });

  it('should have a date and time default placeholder', () => {
    component.placeholder = '';
    component.showTime = true;
    expect(component.dateTimePlaceholder).toBe('01-03-2022 | 12:00');
  });

  it('should have a date, time with seconds default placeholder', () => {
    component.placeholder = '';
    component.showTime = true;
    component.showSeconds = true;
    expect(component.dateTimePlaceholder).toBe('01-03-2022 | 12:00:00');
  });

  it('should have a time default placeholder', () => {
    component.placeholder = '';
    component.timeOnly = true;
    component.showTime = true;
    expect(component.dateTimePlaceholder).toBe('12:00');
  });

  it('should have a time with seconds default placeholder', () => {
    component.placeholder = '';
    component.timeOnly = true;
    component.showTime = true;
    component.showSeconds = true;
    expect(component.dateTimePlaceholder).toBe('12:00:00');
  });

  it('should write value', () => {
    const expectedDate = new Date();
    component.writeValue(expectedDate);
    expect(component.selectedValue).toBe(expectedDate);
  });

  it('should register onChange function', () => {
    const expectedDate = new Date();
    const onChangeFn = jest.fn();
    component.registerOnChange(onChangeFn);
    component.onChange(expectedDate);
    expect(onChangeFn).toHaveBeenCalledWith(expectedDate);
  });

  it('should register onTouched function', () => {
    const expectedDate = new Date();
    const onTouchedFn = jest.fn();
    component.registerOnTouched(onTouchedFn);
    component.onTouched(expectedDate);
    expect(onTouchedFn).toHaveBeenCalled();
  });

  it('should set disabled state', () => {
    component.setDisabledState(true);
    expect(component.disabled).toBe(true);
    component.setDisabledState(false);
    expect(component.disabled).toBe(false);
  });

  it('should trigger onInputComplete event', () => {
    const expectedDate = new Date(2024, 6, 4);
    const expectedStrDate = '04/07/2024';
    const inputElement = fixture.nativeElement.querySelector('input');
    const onInputCompleteSpy = jest.spyOn(component, 'onInputComplete');
    const onCompleteSpy = jest.spyOn(component.onComplete, 'emit');
    const onChangeSpy = jest.fn();
    const onTouchedSpy = jest.fn();
    component.registerOnChange(onChangeSpy);
    component.registerOnTouched(onTouchedSpy);

    inputElement.value = expectedDate;
    inputElement.dispatchEvent(new Event('input'));
    inputElement.dispatchEvent(new Event('blur'));

    fixture.whenStable().then(() => {
      fixture.detectChanges();
      expect(onInputCompleteSpy).toHaveBeenCalled();
      expect(component.selectedInputValue).toBe(expectedStrDate);
      expect(component.selectedValue).toBe(expectedDate);
      expect(onChangeSpy).toHaveBeenCalledWith(expectedDate);
      expect(onTouchedSpy).toHaveBeenCalled();
      expect(onCompleteSpy).toHaveBeenCalled();
    });
  });

  it('should handle ESC key', () => {
    const inputElement = fixture.nativeElement.querySelector('input');
    component.overlayPanel = { overlayVisible: true } as OverlayPanel;
    const event = new KeyboardEvent('keydown', { keyCode: 27 });
    inputElement.dispatchEvent(event);
    expect(component.overlayPanel.overlayVisible).toBe(false);
  });

  it('should handle ENTER key', () => {
    const inputElement = fixture.nativeElement.querySelector('input');
    component.overlayPanel = { overlayVisible: true } as OverlayPanel;
    const event = new KeyboardEvent('keydown', { keyCode: 13 });
    inputElement.dispatchEvent(event);
    expect(component.overlayPanel.overlayVisible).toBe(false);
  });

  it('should handle TAB key', () => {
    const inputElement = fixture.nativeElement.querySelector('input');
    component.overlayPanel = { overlayVisible: true } as OverlayPanel;
    const event = new KeyboardEvent('keydown', { keyCode: 9 });
    inputElement.dispatchEvent(event);
    expect(component.overlayPanel.overlayVisible).toBe(false);
  });

  it('should not handle other keys', () => {
    const inputElement = fixture.nativeElement.querySelector('input');
    component.overlayPanel = { overlayVisible: true } as OverlayPanel;
    const event = new KeyboardEvent('keydown', { keyCode: 65 });
    inputElement.dispatchEvent(event);
    expect(component.overlayPanel.overlayVisible).toBe(true);
  });

  it('should call onChange, onTouched, and overlayPanel.hide in cancel method', () => {
    component.registerOnChange(jest.fn());
    component.registerOnTouched(jest.fn());
    const onChangeSpy = jest.spyOn(component, 'onChange');
    const onTouchedSpy = jest.spyOn(component, 'onTouched');
    const overlayPanelHideSpy = jest.spyOn(component.overlayPanel, 'hide');
    component.cancel();
    expect(component.selectedValue).toBeUndefined();
    expect(component.selectedInputValue).toBeUndefined();
    expect(onChangeSpy).toHaveBeenCalledWith(undefined);
    expect(onTouchedSpy).toHaveBeenCalledWith(undefined);
    expect(overlayPanelHideSpy).toHaveBeenCalled();
  });

  it('should call onChange, onTouched, and overlayPanel.hide in done method', () => {
    const expectedDate = new Date(2024, 6, 4);
    const expectedStrDate = '04-07-2024';
    component.registerOnChange(jest.fn());
    component.registerOnTouched(jest.fn());
    const onChangeSpy = jest.spyOn(component, 'onChange');
    const onTouchedSpy = jest.spyOn(component, 'onTouched');
    const overlayPanelHideSpy = jest.spyOn(component.overlayPanel, 'hide');
    component.selectedValue = expectedDate;
    component.done();
    expect(component.selectedValue).toBe(expectedDate);
    expect(component.selectedInputValue).toBe(expectedStrDate);
    expect(onChangeSpy).toHaveBeenCalledWith(expectedDate);
    expect(onTouchedSpy).toHaveBeenCalledWith(expectedDate);
    expect(overlayPanelHideSpy).toHaveBeenCalled();
  });

  it('should call onChange, onTouched if timeOnly in onDateSelectInCalendar method', () => {
    const expectedDate = new Date(2024, 6, 4);
    const expectedStrDate = '04-07-2024';
    component.timeOnly = true;
    component.registerOnChange(jest.fn());
    component.registerOnTouched(jest.fn());
    const onChangeSpy = jest.spyOn(component, 'onChange');
    const onTouchedSpy = jest.spyOn(component, 'onTouched');
    component.onDateSelectInCalendar(expectedDate);
    expect(component.selectedValue).toBe(expectedDate);
    expect(component.selectedInputValue).toBe(expectedStrDate);
    expect(onChangeSpy).toHaveBeenCalledWith(expectedDate);
    expect(onTouchedSpy).toHaveBeenCalledWith(expectedDate);
  });

  it('should disable done button if dates range is filled', () => {
    component.selectionMode = 'range';
    component.selectedValue = [new Date()];
    fixture.detectChanges();
    component.onDateSelectInCalendar(new Date());
    expect(component.isDoneButtonDisabled).toBeTruthy();
  });

  it('should enable done button if dates range is not filled', () => {
    component.isDoneButtonDisabled = false;
    component.selectionMode = 'range';
    component.selectedValue = [] as Date[];
    fixture.detectChanges();
    component.onDateSelectInCalendar(new Date());
    expect(component.isDoneButtonDisabled).toBeFalsy();
  });

  it('should disable done button if date is filled', () => {
    component.onDateSelectInCalendar(new Date());
    expect(component.isDoneButtonDisabled).toBeFalsy();
  });

  it('should have undefined value if invalid date', () => {
    component.selectedInputValue = '99/99/9999';
    const inputElement = fixture.nativeElement.querySelector('input');
    const onInputCompleteSpy = jest.spyOn(component, 'onInputComplete');
    inputElement.value = '99/99/9999';
    inputElement.dispatchEvent(new Event('input'));
    inputElement.dispatchEvent(new Event('blur'));
    fixture.whenStable().then(() => {
      fixture.detectChanges();
      expect(onInputCompleteSpy).toHaveBeenCalled();
      expect(component.selectedInputValue).toBe(undefined);
      expect(component.selectedValue).toBe(undefined);
    });
  });

  it('should have undefined value if invalid dates range', () => {
    component.selectedInputValue = '99/99/9999 > 12/05/2024';
    component.selectionMode = 'range';
    const inputElement = fixture.nativeElement.querySelector('input');
    const onInputCompleteSpy = jest.spyOn(component, 'onInputComplete');
    inputElement.value = '99/99/9999 > 12/05/2024';
    inputElement.dispatchEvent(new Event('input'));
    inputElement.dispatchEvent(new Event('blur'));
    fixture.whenStable().then(() => {
      fixture.detectChanges();
      expect(onInputCompleteSpy).toHaveBeenCalled();
      expect(component.selectedInputValue).toBe(undefined);
      expect(component.selectedValue).toBe(undefined);
    });
  });
});

