import { Component } from '@angular/core';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'grids-page',
  standalone: true,
  imports: [DemoPageSourceComponent],
  templateUrl: './grids-page.component.html',
  styleUrl: './grids-page.component.scss'
})
export class GridsPageComponent {

}
