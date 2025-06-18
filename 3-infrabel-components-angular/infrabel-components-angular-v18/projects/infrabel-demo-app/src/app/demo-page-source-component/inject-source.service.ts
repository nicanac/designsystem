import {
  ApplicationRef,
  ComponentFactoryResolver,
  Injectable,
  Injector,
  inject,
} from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { DemoPageSourceComponent } from './demo-page-source.component';
import { SourceCodeService } from './source-code.service';
import { parseDocument, DomUtils } from 'htmlparser2';
import { isTag } from 'domhandler';
import serialize from 'dom-serializer';
@Injectable({ providedIn: 'root' })
export class DomInjectorService {
  readonly componentsToSkip = [
    'icons.component',
    'header-navigation.component',
    'demo-side-navigation.component',
    'colors-page.component',
    'spacings-page.component',
  ];
  private router = inject(Router);
  private sourceService = inject(SourceCodeService);

  constructor(
    private appRef: ApplicationRef,
    private injector: Injector,
    private cfr: ComponentFactoryResolver,
  ) {
    // Subscribe to route changes
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.injectHtmlAfterSectionBoxes();
      });
  }
  private injectHtmlAfterSectionBoxes(): void {
    const currentPath = this.router.url.split('?')[0].replace(/^\//, '');
    const route = this.router.config.find((r) => r.path === currentPath);
    const name = route?.data?.['fileName'];

    if (!name || this.componentsToSkip.includes(name)) return;

    this.sourceService.getSource(`${name}.html`).subscribe((htmlString) => {
      const doc = parseDocument(htmlString, {
        xmlMode: true,
      });

      const sourceBoxes = DomUtils.findAll(
        (el) =>
          isTag(el) &&
          el.name === 'div' &&
          el.attribs?.['class']?.includes('section-box'),
        doc.children,
      );

      const targetBoxes = document.querySelectorAll('.section-box');

      targetBoxes.forEach((box, index) => {
        if (box.querySelector('inf-demo-page-source-component')) return;

        const sourceBox = sourceBoxes[index];
        if (!sourceBox) return;

        const rawHtml = sourceBox.children
          .map((child) =>
            serialize(child, { decodeEntities: false, selfClosingTags: true }),
          )
          .join('');

        const factory = this.cfr.resolveComponentFactory(
          DemoPageSourceComponent,
        );
        const componentRef = factory.create(this.injector);
        componentRef.instance.onlyHTML = true;
        componentRef.instance.code = rawHtml;

        this.appRef.attachView(componentRef.hostView);
        const domElem = (componentRef.hostView as any)
          .rootNodes[0] as HTMLElement;
        domElem.classList.add('mt-3');
        box.appendChild(domElem);
      });
    });
  }
}
