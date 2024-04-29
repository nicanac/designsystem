import { Directive, HostBinding, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appRainbow]',
  standalone: true,
})
export class RainbowDirective {
  @HostBinding('style.color') color!: string;
  @HostBinding('style.border-color') borderColor!: string;

  // These work both
  // @HostBinding('style.height') height!: string;
  @HostBinding('style.height.px') heightPx!: number;

  possibleColors = [
    'darksalmon',
    'hotpink',
    'lightskyblue',
    'goldenrod',
    'peachpuff',
    'mediumspringgreen',
    'cornflowerblue',
    'blanchedalmond',
    'lightslategrey',
  ];

  private _host: any;
  private el: HTMLElement;

  get host() {
    return this._host;
  }

  @Input({ alias: 'skeleton', required: true }) set host(val: any) {
    if (!val) return;
    this._host = val;
    console.log('I got host ' + JSON.stringify(this._host));
    // this.el = this._host.el.nativeElement;
    // console.log('I got el ' + this.el);
    this._host.height = '300px';
  }

  @HostListener('keydown') newColor() {
    console.log('KEydown');
    const colorPick = Math.floor(Math.random() * this.possibleColors.length);

    this.color = this.borderColor = this.possibleColors[colorPick];

    // These work both
    // this.height = '300px';
    this.heightPx = Math.max(50, Math.random() * 500);
  }
  
}
