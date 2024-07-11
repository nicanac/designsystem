import { DOCUMENT, NgClass, NgTemplateOutlet } from '@angular/common';
import {
  AfterContentInit,
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  HostBinding,
  Inject,
  Input,
  Renderer2,
  TemplateRef,
  contentChild,
  input,
} from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { FirstCapPipe } from '../pipes/first-cap.pipe';
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
  selector: 'inf-input-wrapper',
  standalone: true,
  imports: [
    NgClass,
    NgTemplateOutlet,
    ButtonDirective,
    TooltipModule,
    FirstCapPipe,
    TranslocoDirective,
  ],
  templateUrl: './input-wrapper.component.html',
  styleUrl: './input-wrapper.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush, // greatly improve the performance
})
export class InputWrapperComponent implements AfterContentInit {
  @Input() labelText?: string;
  @Input() tooltipText?: string;
  @Input() tooltipPosition?: string = 'right';
  @Input() descriptionRight?: boolean;
  @Input() descriptionText?: string;
  @Input() successText?: string;
  @Input() errorText?: string;

  @ContentChild('descriptionContent') descriptionContent?: TemplateRef<any>;
  @ContentChild('successContent') successContent?: TemplateRef<any>;
  @ContentChild('errorContent') errorContent?: TemplateRef<any>;
  @HostBinding('class')
  className = 'input-wrapper';

  optional = input<boolean>(false);

  ariaDescribedby?: string;
  input = contentChild<any>('input');

  private _labelFor: string;
  private _isValid: boolean;
  private _isDirty: boolean;

  constructor(
    @Inject(DOCUMENT) private doc: Document,
    private renderer: Renderer2,
  ) {}

  @HostBinding('class.input-wrapper--error') get classErrorName() {
    return this.isDirty && !this.isValid;
  }
  get labelFor() {
    return this._labelFor;
  }
  get isValid() {
    return this._isValid;
  }
  get isDirty() {
    return this._isDirty;
  }

  @Input({ required: true }) set labelFor(val: string) {
    this._labelFor = val;
    this.ariaDescribedby = `${this._labelFor}-described-by`;
  }
  @Input() set isDirty(val: boolean) {
    this._isDirty = val;
    this.switchInputClasses(this._isDirty, 'ng-dirty', 'ng-pristine');
  }
  @Input() set isValid(val: boolean) {
    this._isValid = val;
    this.switchInputClasses(this._isValid, 'ng-valid', 'ng-invalid');
  }

  switchInputClasses(predicate: boolean, toAdd: string, toRemove: string) {
    const inputElement = this.doc.getElementById(this._labelFor);
    if (!inputElement) return;
    this.renderer.addClass(inputElement, predicate ? toAdd : toRemove);
    this.renderer.removeClass(inputElement, predicate ? toRemove : toAdd);
  }

  showDescribedBy(): boolean {
    const describedByContent = [
      this.descriptionContent,
      this.descriptionText,
      this.errorText,
      this.errorContent,
      this.successText,
      this.successContent,
    ];
    return describedByContent.some((content) => !!content);
  }

  ngAfterContentInit(): void {
    setTimeout(() => {
      const inputElement = this.doc.querySelector(`#${this._labelFor}`);
      if (!inputElement) return;

      this.renderer.setAttribute(
        inputElement,
        'aria-describedby',
        this.ariaDescribedby,
      );
    });
  }
}

