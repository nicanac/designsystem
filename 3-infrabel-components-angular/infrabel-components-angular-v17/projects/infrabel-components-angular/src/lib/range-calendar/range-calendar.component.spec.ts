import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { RangeCalendarComponent } from './range-calendar.component';
import {
  FormGroup,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  FormsModule,
} from '@angular/forms';
import { DatesRangePipe } from '../pipes/dates-range.pipe';
import { DatePipe } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('RangeCalendarComponent', () => {
  let component: RangeCalendarComponent;
  let fixture: ComponentFixture<RangeCalendarComponent>;
  let formBuilder: FormBuilder;
  let datesRangePipe: DatesRangePipe;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RangeCalendarComponent,
        ReactiveFormsModule,
        FormsModule,
        OverlayPanelModule,
        NoopAnimationsModule,
        TranslateModule.forRoot(),
      ],
      providers: [TranslateService],
    }).compileComponents();

    fixture = TestBed.createComponent(RangeCalendarComponent);
    component = fixture.componentInstance;
    datesRangePipe = new DatesRangePipe(new DatePipe('en-US'));
    formBuilder = TestBed.inject(FormBuilder);
    fixture.detectChanges();
  });

  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form model with initial form control dates', () => {
    const formGroup: FormGroup = formBuilder.group({
      dates: [[new Date(2024, 2, 10), new Date(2024, 2, 20)]],
    });
    component.formControl = formGroup.get('dates') as FormControl;
    component.ngOnInit();
    fixture.detectChanges();
    expect(component.selectedDatesRange as Date[]).toEqual(
      formGroup.get('dates').value as Date[],
    );
  });

  it('should change inputStyleClass of span element', () => {
    const inputStyleClass = 'Primeng';
    component.inputStyleClass = inputStyleClass;
    const spanElement: HTMLElement = fqs('.p-input-icon-right');
    fixture.detectChanges();
    expect(spanElement.classList).toContain(inputStyleClass);
  });

  it('should change placeholder of inputfield element', () => {
    const placeholder = 'PRIMENG';
    component.placeholder = placeholder;
    fixture.detectChanges();
    expect(component.inputfield.nativeElement.placeholder).toContain(
      placeholder,
    );
  });

  it('should change inputfield element value', () => {
    const datesRange = [new Date(2024, 2, 18), new Date(2024, 2, 20)];
    const expected = datesRangePipe.transform(datesRange);
    component.onValueChange(datesRange);
    fixture.detectChanges();
    const inputField = component.inputfield.nativeElement as HTMLInputElement;
    expect(inputField?.value).toEqual(expected);
  });

  it('should change calendar ngmodel', () => {
    const datesRange = [new Date(2024, 2, 18), new Date(2024, 2, 20)];
    component.onValueChange(datesRange);
    fixture.detectChanges();
    expect(component.selectedDatesRange).toEqual(datesRange);
  });

  it('should trigger the overlay panel hide on cancel', () => {
    const hideSpy = jest.spyOn(component.overlayPanel, 'hide');
    component.cancel();
    fixture.detectChanges();
    expect(hideSpy).toHaveBeenCalled();
  });

  it('should trigger the overlay panel hide on done', () => {
    const hideSpy = jest.spyOn(component.overlayPanel, 'hide');
    component.done();
    fixture.detectChanges();
    expect(hideSpy).toHaveBeenCalled();
  });

  it('should emit on close event on onHide', () => {
    const closeSpy = jest.spyOn(component.onClose, 'emit');
    component.onHide(null);
    fixture.detectChanges();
    expect(closeSpy).toHaveBeenCalled();
  });

  it('should trigger the overlay panel show on showPanel', () => {
    const showSpy = jest.spyOn(component.overlayPanel, 'show');
    component.showPanel(new Event('click'));
    fixture.detectChanges();
    expect(showSpy).toHaveBeenCalled();
  });

  it('should clear ngModel on cancel', () => {
    component.cancel();
    fixture.detectChanges();
    expect(component.selectedDatesRange).toBeNull();
  });

  it('should call onChange and onTouched on done', () => {
    const onChangeSpy = jest.spyOn(component, 'onChange');
    const onTouchedSpy = jest.spyOn(component, 'onTouched');
    component.done();
    fixture.detectChanges();
    expect(onChangeSpy).toHaveBeenCalled();
    expect(onTouchedSpy).toHaveBeenCalled();
  });

  it('should call onChange and onTouched on cancel', () => {
    const onChangeSpy = jest.spyOn(component, 'onChange');
    const onTouchedSpy = jest.spyOn(component, 'onTouched');
    component.cancel();
    fixture.detectChanges();
    expect(onChangeSpy).toHaveBeenCalled();
    expect(onTouchedSpy).toHaveBeenCalled();
  });

  it('should put focus to false on blur input field event', () => {
    component.inputfield.nativeElement.blur();
    fixture.detectChanges();
    expect(component.focus).toBeFalsy();
  });

  it('should emit onFocus on focus input field event', () => {
    const onFocusSpy = jest.spyOn(component.onFocus, 'emit');
    component.inputfield.nativeElement.focus();
    fixture.detectChanges();
    expect(onFocusSpy).toHaveBeenCalled();
    expect(component.focus).toBeTruthy();
  });

  it('should copy dates range in ngmodel on writeValue', () => {
    const datesRange = [new Date(2024, 2, 18), new Date(2024, 2, 20)];
    component.writeValue(datesRange);
    fixture.detectChanges();
    expect(component.selectedDatesRange).toEqual(datesRange);
  });

  it('should to have a ngModel valid if range dates OK', () => {
    const datesRange = [new Date(2024, 2, 18), new Date(2024, 2, 20)];
    component.required = true;
    component.writeValue(datesRange);
    fixture.detectChanges();
    expect(component.valid).toBeTruthy();
  });

  it('should to have a ngModel invalid if only one date', () => {
    const datesRange = [new Date(2024, 2, 18)];
    component.required = true;
    component.writeValue(datesRange);
    fixture.detectChanges();
    expect(component.valid).toBeFalsy();
  });

  it('should to have a ngModel invalid if range dates NOK', () => {
    const datesRange = [new Date(2024, 2, 18), null];
    component.required = true;
    component.writeValue(datesRange);
    fixture.detectChanges();
    expect(component.valid).toBeFalsy();
  });
});

