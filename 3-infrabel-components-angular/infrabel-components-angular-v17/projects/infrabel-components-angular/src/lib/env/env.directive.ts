import {
  AfterViewInit,
  Directive,
  ElementRef,
  Renderer2,
  computed,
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

/**
 * Directive for applying environment-specific styles to a menu and adding a tag displaying the environment name.
 * The directive sets the CSS variables `--env-color` and `--env-opacity`
 * based on the current environment group.
 * @remarks
 * Wrapper class ".env-logo" should be added to the logo container, or the tag won't be displayed.
 */
@Directive({
  selector: '[infEnv]',
  standalone: true,
})
export class EnvDirective implements AfterViewInit {
  /**
   * The environment group for the directive, that sets up the style (from enum EnvironmentGroup). There are 4 different styles.
   */
  envGroup = input<EnvironmentGroup>(EnvironmentGroup.NONE);
  /**
   * The label for the environment, displayed in the tag.
   */
  envLabel = input<string>(undefined);
  key = computed(() => {
    const envGroup = this.envGroup();
    if (typeof envGroup !== 'string')
      return EnvironmentGroup.NONE.toLowerCase();
    return this.envGroup()?.toLowerCase();
  });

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

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
  ) {
    effect(() => {
      this.handleTag();
    });
    effect(() => {
      // second effect: should depend only of this.key()
      this.updateStyle();
    });
  }

  ngAfterViewInit(): void {
    this.addTag();
  }
  private addTag() {
    if (!this.el.nativeElement || !!this.tag) return;
    const logoContainer = this.el.nativeElement.querySelector('.env-logo');
    this.tag = this.renderer.createElement('div');
    this.renderer.addClass(this.tag, 'p-chip');
    this.renderer.addClass(this.tag, 'p-chip--solid');
    this.renderer.addClass(this.tag, 'p-chip--env');
    if (logoContainer) this.renderer.appendChild(logoContainer, this.tag);
    else
      console.error(
        'Wrapper ".env-logo" should be added to the logo container',
      );
  }

  private updateStyle() {
    const key = this.key();
    if (!this.el) return;
    this.renderer.removeAttribute(this.el.nativeElement, 'style');
    if (!key || key === '') return;
    this.renderer.setAttribute(
      this.el.nativeElement,
      'style',
      `--env-color: ${this.cssEnvVars[key].envColor};
        --env-opacity: ${this.cssEnvVars[key].envOpacity}`,
    );
  }

  private handleTag() {
    const envGroup: EnvironmentGroup = this.envGroup();
    const envLabel = this.envLabel();
    if (!this.tag) return;
    if (!envGroup) {
      this.renderer.addClass(this.tag, 'hidden');
      return;
    }
    this.renderer.removeClass(this.tag, 'hidden');
    this.tag.innerText =
      envLabel && envLabel !== '' ? envLabel : envGroup ? envGroup : '';
  }
}
