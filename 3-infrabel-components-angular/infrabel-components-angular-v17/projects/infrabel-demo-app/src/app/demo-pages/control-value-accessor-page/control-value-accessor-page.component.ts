import { Component } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { CvaReactiveFormComponent } from './cva-reactive-form/cva-reactive-form.component';
import { CvaTemplateDrivenFormComponent } from './cva-template-driven-form/cva-template-driven-form.component';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'control-value-accessor-page',
    standalone: true,
    templateUrl: './control-value-accessor-page.component.html',
    styleUrl: './control-value-accessor-page.component.scss',
    imports: [
        DemoPageTitleComponent,
        CvaReactiveFormComponent,
        CvaTemplateDrivenFormComponent,
        FormsModule
    ]
})
export class ControlValueAccessorPageComponent {
    test: string;
}