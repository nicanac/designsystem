import { Component } from '@angular/core';
import { ChipModule } from 'primeng/chip';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';

@Component({
  selector: 'demo-status',
  standalone: true,
  imports: [ChipModule,DemoPageTitleComponent],
  templateUrl: './status.component.html',
  styleUrl: './status.component.scss'
})
export class StatusComponent {

}
