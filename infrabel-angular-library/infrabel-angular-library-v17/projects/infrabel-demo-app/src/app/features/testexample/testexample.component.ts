import { Component } from '@angular/core';
import { ExampleComponent } from '../../../../../infrabel-angular-library/src/public-api';

@Component({
  selector: 'inf-testexample',
  standalone: true,
  imports: [ExampleComponent],
  templateUrl: './testexample.component.html',
  styleUrl: './testexample.component.css',
})
export class TestexampleComponent {}
