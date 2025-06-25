import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SelectButtonModule } from 'primeng/selectbutton';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'view-toggle-page',
  standalone: true,
  imports: [FormsModule, SelectButtonModule, DemoPageSourceComponent],
  templateUrl: './view-toggle-page.component.html',
  styleUrl: './view-toggle-page.component.scss'
})
export class ViewTogglePageComponent implements OnInit {

  value = 0;
  options = signal<any[]>([]);

  value2 = 1;
  options2 = signal<any[]>([]);

  value3 = 1;
  options3 = signal<any[]>([]);

  value4 = '';
  options4 = signal<any[]>([]);

  ngOnInit() {
    this.updateOptions();
  }

  private updateOptions() {
    const options = [
      { label: "List", icon: 'fa fa-list-radio', value: 0 },
      { label: "Chart", icon: 'fa fa-chart-pie-simple', value: 1 },
      { label: "Table", icon: 'fa fa-table', value: 2 },
      { label: "Tree", icon: 'fa fa-code-fork', value: 3 }, 
      { label: "Calendar", icon: 'fa fa-calendar', value: 4 }
    ];
    this.options.set(options);
    
    const options2 = [
      { label: "View 1", value: 0 },
      { label: "View 2", value: 1 }
    ];
    this.options2.set(options2);
    
    const options3 = [
      { icon: 'fa fa-chart-simple', value: 0, ariaLabel: 'Première option' },
      { icon: 'fa fa-table', value: 1, ariaLabel: 'Seconde option' }
    ];
    this.options3.set(options3);

    const options4 = [
      { label: "Chart", icon: 'fa fa-chart-simple', value: 0},
      { label: "Table", icon: 'fa fa-table', value: 1},
      { label: "Text", icon: 'fa fa-file', value: 2, disabled: true },
    ];
    this.options4.set(options4);
  }
}
