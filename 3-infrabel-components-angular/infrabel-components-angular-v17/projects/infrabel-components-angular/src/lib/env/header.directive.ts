import {
  AfterViewInit,
  Directive,
  ElementRef,
  HostBinding,
  Renderer2,
  effect,
  input,
} from '@angular/core';
import { ConfigService, Environment, FirstCapPipe } from '../../public-api';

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
  key = this.config.envName.toLowerCase();
  tag: HTMLDivElement;

  cssEnvVars: Record<string, CssEnvVar> = {
    dev: {
      mainColor: 'var(--color-cyan)',
      mainOpacity: '0',
    },
    int: {
      mainColor: 'var(--theme-env-bld)',
      mainOpacity: 'var(--theme-env-opacity)',
    },
    deg: {
      mainColor: 'var(--theme-env-bld)',
      mainOpacity: 'var(--theme-env-opacity)',
    },
    bld: {
      mainColor: 'var(--theme-env-bld)',
      mainOpacity: 'var(--theme-env-opacity)',
    },
    tst: {
      mainColor: 'var(--theme-functional-warning)',
      mainOpacity: 'var(--theme-env-opacity)',
    },
    acc: {
      mainColor: 'var(--theme-functional-error)',
      mainOpacity: 'var(--theme-env-opacity)',
    },
    pre: {
      mainColor: 'var(--theme-functional-error)',
      mainOpacity: 'var(--theme-env-opacity)',
    },
    eva: {
      mainColor: 'var(--theme-functional-success)',
      mainOpacity: 'var(--theme-env-opacity)',
    },
    edu: {
      mainColor: 'var(--theme-functional-success)',
      mainOpacity: 'var(--theme-env-opacity)',
    },
    prd: {
      mainColor: 'var(--color-cyan)',
      mainOpacity: '0',
    },
  };
  envName = input<Environment>(this.config.envName);
  private _envName: Environment = this.config.envName;

  // private _envName = ;
  private firstCap = new FirstCapPipe();

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    private config: ConfigService,
  ) {
    effect(() => {
      if (!this.envName() || <string>this.envName() === '') return;
      this._envName = this.envName();
      this.key = this._envName.toLowerCase();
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
    if (this.el) {
      this.renderer.removeAttribute(this.el.nativeElement, 'style');
      this.renderer.setAttribute(
        this.el.nativeElement,
        'style',
        `--env-color: ${this.cssEnvVars[this.key].mainColor};
        --env-opacity: ${this.cssEnvVars[this.key].mainOpacity}`,
      );
    }
  }

  private addTag() {
    if (!this.el.nativeElement || !!this.tag) return;
    const logo = this.el.nativeElement.querySelector('inf-appname-logo');
    this.tag = this.renderer.createElement('div');
    this.renderer.addClass(this.tag, 'p-chip');
    this.renderer.addClass(this.tag, 'p-chip--solid');
    if (logo)
      this.renderer.insertBefore(
        this.el.nativeElement.querySelector('.header-navigation-wrapper'),
        this.tag,
        this.renderer.nextSibling(logo),
      );
    else console.error('inf-appname-logo is missing in header');
  }

  private handleTag() {
    if (!this.tag) return;
    if (this._envName === Environment.PRD) {
      this.renderer.addClass(this.tag, 'hidden');
      return;
    }
    this.renderer.removeClass(this.tag, 'hidden');
    this.tag.innerText = this.firstCap.transform(this.key);
    return;
  }
}
