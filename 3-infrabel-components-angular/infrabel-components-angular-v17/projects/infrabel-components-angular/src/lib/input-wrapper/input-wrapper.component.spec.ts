import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  Renderer2,
  ViewChild,
} from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { InputWrapperComponent } from './input-wrapper.component';

@Component({
  template: ` <inf-input-wrapper
    #wrapper
    labelText="Label Text"
    labelFor="label-input"
  >
    <input
      id="label-input"
      type="text"
      pInputText
      placeholder="Placeholder"
    />
  </inf-input-wrapper>`,
  standalone: true,
  imports: [InputWrapperComponent, TranslateModule],
  providers: [TranslateService],
})
class TestComponent {
  @ViewChild('wrapper') wrapper: InputWrapperComponent;
  // _optional: false;
  // @Input() set optional(val: boolean) {
  //   this._optional = val;
  // }
}

export async function runOnPushChangeDetection<T>(
  cf: ComponentFixture<T>,
): Promise<void> {
  const cd = cf.debugElement.injector.get<ChangeDetectorRef>(
    // tslint:disable-next-line:no-any
    ChangeDetectorRef as any,
  );
  cd.detectChanges();
  cd.markForCheck();
  await cf.whenStable();
  return;
}

describe('InputWrapperComponent', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let inputElement: HTMLInputElement;
  const inputId = 'label-input';
  const labelText = 'Label Text';

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CommonModule,
        InputWrapperComponent,
        TestComponent,
        TranslateModule.forRoot(),
      ],
      providers: [Renderer2, TranslateService],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    inputElement = fixture.nativeElement.querySelector(
      `#${inputId}`,
    ) as HTMLInputElement;
  });

  it('when instantiated, should be created with default values', async () => {
    expect(component).toBeTruthy();
    expect(component.wrapper.optional()).toBe(false);
    expect(component.wrapper.labelFor).toBe(inputId);
  });

  it('when instantiated, should create aria-describedby attribute on input with value based on labelFor', async () => {
    expect(component.wrapper.ariaDescribedby).toBe(`${inputId}-described-by`);
    expect(inputElement).toBeTruthy();
    expect(inputElement.getAttribute('aria-describedby')).toBe(
      'label-input-described-by',
    );
  });

  it('when label text specified, should create a label element with label text and for attribute', async () => {
    const label = fixture.nativeElement.querySelector(
      'label',
    ) as HTMLLabelElement;

    expect(component.wrapper.labelText).toBe(labelText);
    expect(label).toBeTruthy();
    expect(label.innerText).toBe(`${labelText} `);
    expect(label.getAttribute('for')).toBe(inputId);
  });

  // it('when label text specified and not required, should add (optional) text to the label', fakeAsync(async () => {
  //   component.wrapper.optional = input(true);
  //   // fixture.componentRef..setInput('')
  //   // fixture.componentRef.changeDetectorRef.detectChanges();
  //   // await runOnPushChangeDetection(fixture);
  //   // tick();
  //   // fixture.detectChanges();
  //   // await fixture.whenStable();

  //   const label = fixture.nativeElement.querySelector(
  //     'label',
  //   ) as HTMLLabelElement;

  //   expect(label.innerText).toBe(`${labelText} (infrabel.optional)`);
  // }));

  it('should...', async () => {});
});
