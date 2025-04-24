import { ApplicationRef, ComponentFactoryResolver, Injectable, Injector, inject } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { ShowSourceComponent } from './demo-page-source.component';
import { ComponentSourceService } from './source-code.service';

@Injectable({ providedIn: 'root' })
export class DomInjectorService {
    readonly componentsToSkip = ["icons.component"];
    private router = inject(Router);
    private sourceService = inject(ComponentSourceService);


    constructor(
        private appRef: ApplicationRef,
        private injector: Injector,
        private cfr: ComponentFactoryResolver,) {
        // Subscribe to route changes
        this.router.events.pipe(
            filter(event => event instanceof NavigationEnd)
        ).subscribe(() => {
            this.injectHtmlAfterSectionBoxes();
        });
    }

    private injectHtmlAfterSectionBoxes(): void {
        const currentPath = this.router.url.split('?')[0].replace(/^\//, '');
        const name = this.router.config.find(r => r.path === currentPath)?.data['fileName'];
        if (!name || this.componentsToSkip.includes(name)) return;

        const basePath = `assets/components/${name}`;

        this.sourceService.getSource(`${basePath}.html`).subscribe(htmlString => {
            const parser = new DOMParser();
            const doc = parser.parseFromString(htmlString, 'text/html');

            const sourceBoxes = doc.querySelectorAll('.section-box');
            const targetBoxes = document.querySelectorAll('.section-box');

            targetBoxes.forEach((box, index) => {
                if (box.querySelector('inf-demo-page-source-component')) return;
                const sourceBox = sourceBoxes[index];
                if (!sourceBox) return;
                const factory = this.cfr.resolveComponentFactory(ShowSourceComponent);
                const componentRef = factory.create(this.injector);
                componentRef.instance.onlyHTML = true;
                componentRef.instance.code = sourceBox.innerHTML;
                this.appRef.attachView(componentRef.hostView);
                const domElem = (componentRef.hostView as any).rootNodes[0] as HTMLElement;
                domElem.classList.add('mt-3');
                box.appendChild(domElem);
            });
        });
    }
}