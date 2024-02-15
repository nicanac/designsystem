import {
  ChangeDetectionStrategy,
  Component,
  Input,
  ViewEncapsulation,
  forwardRef,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { InputSwitch, InputSwitchModule } from 'primeng/inputswitch';
import { LabeledInputBaseComponent } from '../labeled-input-base/labeled-input-base.component';
export const LABELED_INPUTSWITCH_VALUE_ACCESSOR: any = {
  provide: NG_VALUE_ACCESSOR,
  // eslint-disable-next-line @typescript-eslint/no-use-before-define, no-use-before-define
  useExisting: forwardRef(() => LabeledInputSwitchComponent),
  multi: true,
};
@Component({
  selector: 'inf-labeled-input-switch',
  standalone: true,
  imports: [LabeledInputBaseComponent, InputSwitchModule],
  providers: [LABELED_INPUTSWITCH_VALUE_ACCESSOR],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './labeled-input-switch.component.html',
  styleUrl: './labeled-input-switch.component.scss',
})
export class LabeledInputSwitchComponent
  extends InputSwitch
  implements ControlValueAccessor
{
  @Input() labelText = '';
}
