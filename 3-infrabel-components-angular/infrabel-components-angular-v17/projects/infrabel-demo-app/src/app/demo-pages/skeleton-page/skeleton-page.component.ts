import { AfterViewInit, Component } from '@angular/core';
import { SkeletonWrapperComponent } from '../../../../../infrabel-components-angular/src/public-api';

@Component({
    selector: 'skeleton-page',
    standalone: true,
    templateUrl: './skeleton-page.component.html',
    styleUrl: './skeleton-page.component.scss',
    imports: [SkeletonWrapperComponent]
})
export class SkeletonPageComponent implements AfterViewInit {
    
    loaded = false;

    loadingParagraph = 'This paragraph should never be shown';
    loadingH1 = 'This h1 should never be shown';
    loadingH2 = 'This h2 should never be shown';
    loadingH3 = 'This h3 should never be shown';

    ngAfterViewInit(): void {
        setTimeout(() => {
            this.loadingParagraph = 'Paragraph has been loaded';
            this.loadingH1 = 'H1 has been loaded';
            this.loadingH2 = 'H2 has been loaded';
            this.loadingH3 = 'H3 has been loaded';
            this.loaded = true;
        }, 5000);
    }

}
