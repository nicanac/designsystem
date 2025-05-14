import { NgClass, DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  Renderer2,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import { ScrollPanel } from 'primeng/scrollpanel';
import { objectEquals } from '../utils';
import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'group-dates-table',
  standalone: true,
  imports: [Button, DatePipe, NgClass, TableModule,DemoPageSourceComponent],
  templateUrl: './group-dates-table.component.html',
  styleUrls: ['./group-dates-table.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GroupDatesTableComponent {
  @Input() isValidFormSubmitted: boolean;
  @Input({ required: true }) sbItem: any;

  @Output() onEditDate: EventEmitter<any> = new EventEmitter();

  @ViewChild('scrollPanel') scrollPanel: ScrollPanel;

  nothingFilledAtAll = false;
  private ed: any;

  constructor(private r2: Renderer2) {}

  get editedDate() {
    return this.ed;
  }

  @Input() set editedDate(v: any) {
    this.ed = v;
  }

  editDateTrainChars(date: any) {
    this.onEditDate.emit(date);
  }

  hasGroupValues(d: any) {
    return objectEquals(
      this.sbItem.trainCharacteristicSet,
      d.trainCharacteristicSet,
    );
  }
}
