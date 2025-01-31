import { NgClass } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Input
} from '@angular/core';

/**
 * Represents the symbol component (duotone). Those symbols from an svg sprite.
 */
@Component({
  selector: 'inf-symbol',
  templateUrl: './symbol.component.html',
  styleUrls: ['./symbol.component.scss'],
  standalone: true,
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SymbolComponent {
    /**
   * The href of the icon.
   */
    href: string;
    
    private _symbol: string;

  /**
   * Gets the current symbol value.
   * @returns The symbol value.
   */
  get symbol(): string {
    return this._symbol;
  }
@Input({ required: true }) set symbol(val: string) {
    if (!val) {
      console.error('Icon value is required');
      return;
    }
    this._symbol = val;
    this.href = `./assets/images/inf-symbols.svg#${this._symbol}`;
  }
}
