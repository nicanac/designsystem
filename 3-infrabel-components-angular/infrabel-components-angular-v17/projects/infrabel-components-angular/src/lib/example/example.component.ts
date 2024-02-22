import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ExampleService } from '../example-service/example.service';

@Component({
  selector: 'inf-example',
  standalone: true,
  imports: [ButtonModule],
  templateUrl: './example.component.html',
  styleUrl: './example.component.scss',
})
export class ExampleComponent {
  constructor(private service: ExampleService) {
    console.log(
      this.service.printHello(
        'ExampleService_InjectionTests from example component',
      ),
    );
  }
}
