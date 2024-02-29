import { Component } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { PaginatorModule } from 'primeng/paginator';

@Component({
  selector: 'inf-paginator',
  standalone: true,
  imports: [ DemoPageTitleComponent, PaginatorModule ],
  templateUrl: './paginator.component.html',
  styleUrl: './paginator.component.scss'
})
export class PaginatorComponent {
  first = 0;
  rows = 1;
  totalRecords = 10;
}
