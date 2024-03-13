import { Component, Input } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { FormElementWrapperComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { FormsModule } from '@angular/forms';
import { TooltipModule } from 'primeng/tooltip';
import { ButtonModule } from 'primeng/button';

@Component({
    selector: 'demo-wrapper-test-page',
    standalone: true,
    templateUrl: './wrapper-test-page.component.html',
    styleUrl: './wrapper-test-page.component.scss',
    imports: [
        DemoPageTitleComponent,
        InputTextModule,
        InputTextareaModule,
        FormElementWrapperComponent,
        FormsModule,
        TooltipModule,
        ButtonModule
    ]
})
export class WrapperTestPageComponent {
    protected successValue: string;
    protected errorValue: string;
    protected errorDescriptionValue: string;
    protected textAreaMaxLength= 20;
    protected textAreaValue='';
}
