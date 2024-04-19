import {
  AfterViewInit,
  Directive,
  ElementRef,
  HostBinding,
  Renderer2,
  effect,
  input,
} from '@angular/core';
import { ConfigService, Environment } from '../config.service';
import { FirstCapPipe } from './../pipes/first-cap.pipe';

interface CssEnvVar {
  mainColor: string;
  mainOpacity: string;
}

@Directive({
  selector: '[infHeader]',
  standalone: true,
})
export class HeaderDirective implements AfterViewInit {
  @HostBinding('class')
  className = 'header-navigation';
  key = this.config.envName.toLowerCase();
  tag: HTMLDivElement;

  cssEnvVars: Record<string, CssEnvVar> = {
    dev: {
      mainColor: 'var(--theme-functional-warning)',
      mainOpacity: 'var(--theme-functional-opacity)',
    },
    int: {
      mainColor: 'var(--theme-functional-warning)',
      mainOpacity: 'var(--theme-functional-opacity)',
    },
    deg: {
      mainColor: 'var(--theme-functional-warning)',
      mainOpacity: 'var(--theme-functional-opacity)',
    },
    bld: {
      mainColor: 'var(--theme-functional-warning)',
      mainOpacity: 'var(--theme-functional-opacity)',
    },
    tst: {
      mainColor: 'var(--theme-functional-warning)',
      mainOpacity: 'var(--theme-functional-opacity)',
    },
    acc: {
      mainColor: 'var(--theme-functional-warning)',
      mainOpacity: 'var(--theme-functional-opacity)',
    },
    pre: {
      mainColor: 'var(--theme-functional-warning)',
      mainOpacity: 'var(--theme-functional-opacity)',
    },
    eva: {
      mainColor: 'var(--theme-functional-warning)',
      mainOpacity: 'var(--theme-functional-opacity)',
    },
    edu: {
      mainColor: 'var(--theme-functional-warning)',
      mainOpacity: 'var(--theme-functional-opacity)',
    },
    prd: {
      mainColor: 'var(--theme-functional-warning)',
      mainOpacity: 'var(--theme-functional-opacity)',
    },
  };
  envName = input<Environment>(this.config.envName);

  // private _envName = ;
  private firstCap = new FirstCapPipe();

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    private config: ConfigService,
  ) {
    effect(() => {
      this.key = this.envName().toLowerCase();
      this.handleTag();
      this.updateStyle();
    });
  }

  ngAfterViewInit(): void {
    this.updateStyle();
    this.addTag();
  }

  private updateStyle() {
    if (this.el) {
      this.renderer.removeAttribute(this.el.nativeElement, 'style');
      this.renderer.setAttribute(
        this.el.nativeElement,
        'style',
        `--main-color: ${this.cssEnvVars[this.key].mainColor};
        --main-opacity: ${this.cssEnvVars[this.key].mainOpacity}`,
      );
    }
  }

  private addTag() {
    if (!this.el.nativeElement) return;
    const logo = this.el.nativeElement.querySelector('inf-appname-logo');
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
    if (this.envName() === Environment.PRD) {
      this.renderer.addClass(this.tag, 'hidden');
      return;
    }
    this.renderer.removeClass(this.tag, 'hidden');
    this.tag.innerText = this.firstCap.transform(this.key);
    return;
  }
}
