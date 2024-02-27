import { Component } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'demo-labeled-input',
  standalone: true,
  imports: [ InputTextModule],
  templateUrl: './labeled-input.component.html',
  styleUrl: './labeled-input.component.scss'
})
export class LabeledInputComponent {

}
