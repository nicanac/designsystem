import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { CalendarComponent } from './calendar.component';
import {
  FormGroup,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  FormsModule,
} from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { By } from '@angular/platform-browser';

describe('CalendarComponent', () => {
  let component: CalendarComponent;
  let fixture: ComponentFixture<CalendarComponent>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CalendarComponent,
        ReactiveFormsModule,
        FormsModule,
        OverlayPanelModule,
        NoopAnimationsModule,
        TranslateModule.forRoot(),
      ],
      providers: [TranslateService],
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
