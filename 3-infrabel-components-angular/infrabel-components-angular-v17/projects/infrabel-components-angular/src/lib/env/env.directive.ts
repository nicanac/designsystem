import {
  AfterViewInit,
  Directive,
  ElementRef,
  HostBinding,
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
  mainColor: string;
  mainOpacity: string;
}

@Directive({
  selector: '[infEnv]',
  standalone: true,
})
export class EnvDirective implements AfterViewInit {
  @HostBinding('class')
  className = 'header-navigation';
  key = EnvironmentGroup.NONE.toLowerCase();
  tag: HTMLDivElement;

  cssEnvVars: Record<string, CssEnvVar> = {
    dev: {
      mainColor: 'var(--theme-functional-warning)',
      mainOpacity: 'var(--theme-functional-opacity)',
    },
    tst: {
      mainColor: 'var(--theme-functional-warning)',
      mainOpacity: 'var(--theme-functional-opacity)',
    },
    qat: {
      mainColor: 'var(--theme-functional-warning)',
      mainOpacity: 'var(--theme-functional-opacity)',
    },
    pre: {
      mainColor: 'var(--theme-functional-warning)',
      mainOpacity: 'var(--theme-functional-opacity)',
    },
  };
  envGroup = input<EnvironmentGroup>(EnvironmentGroup.NONE);
  label = input<string>(undefined);
  appendTo = input<string>('inf-appname-logo');

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
  ) {
    effect(() => {
      this.key = this.envGroup()?.toLowerCase();
      console.log(this.key, this.envGroup());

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
    console.log(this.key, this.envGroup());
    if (this.key === '') return;
    this.renderer.setAttribute(
      this.el.nativeElement,
      'style',
      `--main-color: ${this.cssEnvVars[this.key].mainColor};
        --main-opacity: ${this.cssEnvVars[this.key].mainOpacity}`,
    );
  }

  private addTag() {
    if (!this.el.nativeElement || !!this.tag) return;
    const logo = this.el.nativeElement.querySelector(this.appendTo());
    this.tag = this.renderer.createElement('div');
    this.renderer.addClass(this.tag, 'p-chip');
    if (logo)
      this.renderer.insertBefore(
        this.el.nativeElement,
        this.tag,
        this.renderer.nextSibling(logo),
      );
    else console.error('inf-appname-logo is missing in header');
  }

  private handleTag() {
    if (!this.tag) return;
    if (this.envGroup() === EnvironmentGroup.NONE) {
      this.renderer.addClass(this.tag, 'hidden');
      return;
    }
    this.renderer.removeClass(this.tag, 'hidden');
    this.tag.innerText = this.label() || this.envGroup();
  }
}
