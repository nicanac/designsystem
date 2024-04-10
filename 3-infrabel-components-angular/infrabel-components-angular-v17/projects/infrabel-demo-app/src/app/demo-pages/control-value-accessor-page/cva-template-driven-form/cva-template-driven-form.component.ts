import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ExampleWrappedInputComponent } from '../example-wrapped-input/example-wrapped-input.component';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'cva-template-driven-form',
  standalone: true,
  imports: [
    ExampleWrappedInputComponent,
    FormsModule,
    InputTextModule
  ],
  templateUrl: './cva-template-driven-form.component.html',
  styleUrl: './cva-template-driven-form.component.scss'
})
export class CvaTemplateDrivenFormComponent {
  templateDrivenFormField1Value: string;
}
