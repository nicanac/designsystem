import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { CustomCalendarComponent } from './custom-calendar.component';
import {
  FormGroup,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  FormsModule,
} from '@angular/forms';
import { DatePipe } from '@angular/common';
import { DatesRangePipe } from '../pipes/dates-range.pipe';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { By } from '@angular/platform-browser';

describe('CustomCalendarComponent', () => {
  let component: CustomCalendarComponent;
  let fixture: ComponentFixture<CustomCalendarComponent>;
  let formBuilder: FormBuilder;
  let datePipe: DatePipe;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CustomCalendarComponent,
        ReactiveFormsModule,
        FormsModule,
        OverlayPanelModule,
        NoopAnimationsModule,
        TranslateModule.forRoot(),
      ],
      providers: [TranslateService],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomCalendarComponent);
    component = fixture.componentInstance;
    datePipe = new DatePipe('en-US');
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
    expect(component.selectedValue as Date[]).toEqual(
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
    expect(component.selectedValue).toBeUndefined();
    expect(component.selectedInputValue).toBeUndefined();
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

});
