import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RangeCalendarComponent } from './range-calendar.component';
import { FormGroup, FormBuilder, FormControl, ReactiveFormsModule, FormsModule } from '@angular/forms';

describe('RangeCalendarComponent', () => {
  let component: RangeCalendarComponent;
  let fixture: ComponentFixture<RangeCalendarComponent>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ RangeCalendarComponent, ReactiveFormsModule, FormsModule ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RangeCalendarComponent);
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
      dates: [[ new Date(2024, 2, 10), new Date(2024, 2, 20) ]]
    });
    component.formControl = formGroup.get('dates') as FormControl;
    component.ngOnInit();
    fixture.detectChanges();
    expect(component.selectedDatesRange as Date[]).toEqual(
      formGroup.get('dates').value as Date[]);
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
    expect(component.inputfield.nativeElement.placeholder).toContain(placeholder);
  });
});
