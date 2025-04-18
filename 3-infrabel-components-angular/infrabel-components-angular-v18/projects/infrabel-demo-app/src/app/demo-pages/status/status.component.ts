import { Component } from '@angular/core';
import { ChipModule } from 'primeng/chip';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { ShowSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-status',
  standalone: true,
  imports: [ChipModule,DemoPageTitleComponent,ShowSourceComponent],
  templateUrl: './status.component.html',
  styleUrl: './status.component.scss'
})
export class StatusComponent {

}
