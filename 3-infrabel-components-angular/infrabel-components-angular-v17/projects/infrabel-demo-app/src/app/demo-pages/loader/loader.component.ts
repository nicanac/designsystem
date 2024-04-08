import { Component } from '@angular/core';
import {ProgressSpinnerModule} from "primeng/progressspinner";
import {DemoPageTitleComponent} from "../../demo-page-title/demo-page-title.component";

@Component({
  selector: 'loader',
  standalone: true,
  imports: [DemoPageTitleComponent, ProgressSpinnerModule],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss'
})
export class LoaderComponent {

}
