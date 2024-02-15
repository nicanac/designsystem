import {
  ChangeDetectionStrategy,
  Component,
  Input,
  ViewEncapsulation,
  forwardRef,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { InputSwitch, InputSwitchModule } from 'primeng/inputswitch';
import { InputWrapperComponent } from '../input-wrapper/input-wrapper.component';
export const WRAPPED_INPUTSWITCH_VALUE_ACCESSOR: any = {
  provide: NG_VALUE_ACCESSOR,
  // eslint-disable-next-line @typescript-eslint/no-use-before-define, no-use-before-define
  useExisting: forwardRef(() => WrappedInputSwitchComponent),
  multi: true,
};
@Component({
  selector: 'inf-wrapped-input-switch',
  standalone: true,
  imports: [InputWrapperComponent, InputSwitchModule],
  providers: [WRAPPED_INPUTSWITCH_VALUE_ACCESSOR],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './wrapped-input-switch.component.html',
  styleUrl: './wrapped-input-switch.component.scss',
})
export class WrappedInputSwitchComponent
  extends InputSwitch
  implements ControlValueAccessor
{
  @Input() labelText = '';
  @Input() hasLabelAfter = false;
}
