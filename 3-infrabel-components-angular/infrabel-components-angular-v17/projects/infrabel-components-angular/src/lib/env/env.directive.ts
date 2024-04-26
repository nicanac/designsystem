import {
  AfterViewInit,
  Directive,
  ElementRef,
  Renderer2,
  effect,
  input,
} from '@angular/core';

export enum EnvironmentGroup {
  NONE = '',
  DEV = 'DEV',
  TST = 'TST',
  QAT = 'QAT',
  PRE = 'PRE',
}

interface CssEnvVar {
  envColor: string;
  envOpacity: string;
}

@Directive({
  selector: '[infEnv]',
  standalone: true,
})
export class EnvDirective implements AfterViewInit {
  key = EnvironmentGroup.NONE.toLowerCase();
  tag: HTMLDivElement;

  cssEnvVars: Record<string, CssEnvVar> = {
    dev: {
      envColor: 'var(--theme-env-dev)',
      envOpacity: 'var(--theme-env-opacity)',
    },
    tst: {
      envColor: 'var(--theme-functional-warning)',
      envOpacity: 'var(--theme-env-opacity)',
    },
    qat: {
      envColor: 'var(--theme-functional-error)',
      envOpacity: 'var(--theme-env-opacity)',
    },
    pre: {
      envColor: 'var(--theme-functional-success)',
      envOpacity: 'var(--theme-env-opacity)',
    },
  };
  envGroup = input<EnvironmentGroup>(EnvironmentGroup.NONE);
  label = input<string>(undefined);
  private _envGroup = EnvironmentGroup.NONE;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
  ) {
    effect(() => {
      // when input is === '', !this.envGroup() returns true so we have to check the type O_o
      if (typeof this.envGroup() !== 'string') return;
      this._envGroup = this.envGroup();
      this.key = this.envGroup()?.toLowerCase();

      this.handleTag();
      this.updateStyle();
    });
  }

  ngAfterViewInit(): void {
    this.updateStyle();
    this.addTag();
    this.handleTag();
  }

  private updateStyle() {
    if (!this.el) return;
    this.renderer.removeAttribute(this.el.nativeElement, 'style');
    if (!this.key || this.key === '') return;
    this.renderer.setAttribute(
      this.el.nativeElement,
      'style',
      `--env-color: ${this.cssEnvVars[this.key].envColor};
        --env-opacity: ${this.cssEnvVars[this.key].envOpacity}`,
    );
  }

  private addTag() {
    if (!this.el.nativeElement || !!this.tag) return;
    const logoContainer = this.el.nativeElement.querySelector('.header-logo');
    this.tag = this.renderer.createElement('div');
    this.renderer.addClass(this.tag, 'p-chip');
    this.renderer.addClass(this.tag, 'p-chip--solid');
    if (logoContainer) this.renderer.appendChild(logoContainer, this.tag);
    else console.error('Wrapper ".header-logo" should be added in header');
  }

  private handleTag() {
    if (!this.tag) return;
    if (this._envGroup === EnvironmentGroup.NONE) {
      this.renderer.addClass(this.tag, 'hidden');
      return;
    }
    this.renderer.removeClass(this.tag, 'hidden');
    this.tag.innerText =
      this.label() && this.label() !== ''
        ? this.label()
        : this._envGroup
          ? this._envGroup
          : '';
  }
}
