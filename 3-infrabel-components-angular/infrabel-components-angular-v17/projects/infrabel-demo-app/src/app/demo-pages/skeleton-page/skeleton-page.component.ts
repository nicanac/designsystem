import { Component } from '@angular/core';
import { SkeletonWrapperComponent } from '../../../../../infrabel-components-angular/src/public-api';

@Component({
    selector: 'skeleton-page',
    standalone: true,
    templateUrl: './skeleton-page.component.html',
    styleUrl: './skeleton-page.component.scss',
    imports: [SkeletonWrapperComponent]
})
export class SkeletonPageComponent {

}
