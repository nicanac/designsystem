import { DOCUMENT, NgClass } from '@angular/common';
import {
  Component,
  ElementRef,
  EventEmitter,
  Inject,
  Input,
  OnInit,
  Output,
  Renderer2,
  booleanAttribute,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PrimeNGConfig } from 'primeng/api';
import { DropdownModule } from 'primeng/dropdown';
import { OverlayDirective } from '../overlay/overlay.directive';
import { InfUtils } from './../inf-utils';
import { LanguageOption, LanguageService } from './language.service';
import { TranslocoService } from '@jsverse/transloco';

/**
 * Represents a language switch component.
 * Uses LanguageService to get the available languages and display them in a dropdown. Default available languages can be changed, as well as default selected language.
 */
@Component({
  selector: 'inf-language-switch',
  standalone: true,
  imports: [NgClass, DropdownModule, FormsModule, OverlayDirective],
  templateUrl: './language-switch.component.html',
  styleUrl: './language-switch.component.scss',
})
export class LanguageSwitchComponent implements OnInit {
  /**
   * Event emitted when the selected language is changed.
   */
  @Output() onChangeLanguage: EventEmitter<string> = new EventEmitter();

  /**
   * Determines whether the component is displayed in full mode.
   */
  @Input({ transform: booleanAttribute }) isFull: boolean;

  /**
   * The context of the component.
   */
  @Input() context: string;

  /**
   * Array of language options.
   */
  private _langs: Array<LanguageOption>;
  /**
   * Allows automatic unsubscriptions when the component is destroyed.
   */
  private destroy$ = InfUtils.destroy();

  /**
   * Constructs a new instance of the LanguageSwitchComponent.
   * @param languageService - The language service.
   * @param translocoService - The Transloco service.
   * @param primengConfig - The PrimeNG config.
   * @param renderer - The renderer.
   * @param document - The document.
   * @param el - The element reference.
   */
  constructor(
    private languageService: LanguageService,
    private translocoService: TranslocoService,
    private primengConfig: PrimeNGConfig,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: any,
    public el: ElementRef,
  ) {}

  /**
   * Gets the currently selected language.
   */
  get selectedLang() {
    return this.languageService.getLanguage();
  }

  /**
   * Gets the available languages.
   */
  get langs() {
    return this._langs;
  }

  /**
   * Sets the array of available languages and sorts them alphabetically.
   */
  @Input() set langs(val: Array<LanguageOption>) {
    this._langs = val.sort((a, b) =>
      a.label < b.label ? -1 : a.label > b.label ? 1 : 0,
    );
  }

  /**
   * Sets the selected language and updates the component.
   * @param val - The selected language.
   */
  @Input() set selectedLang(val: string | undefined) {
    if (!val) return;
    this.languageService.setLanguage(val);
    this.changeLang();
  }

  /**
   * Initializes the component and primeng translation.
   */
  ngOnInit() {
    this.translocoService
      .selectTranslation()
      .pipe(this.destroy$())
      .subscribe(() => {
        this.primengConfig.setTranslation(
          this.translocoService.translateObject('primeng'),
        );
      });
    if (!this.selectedLang)
      this.selectedLang = this.languageService.getLanguage();
    if (!this.langs)
      this.langs = this.languageService.getDefaultConfig().languages;

    this.initTranslateService();
  }

  /**
   * Changes the selected language and updates the component.
   */
  changeLang() {
    this.translocoService.setActiveLang(this.selectedLang);
    this.translocoService.setDefaultLang(this.selectedLang);
    this.onChangeLanguage.emit(this.selectedLang);
    this.setHTMLAttribute();
  }

  /**
   * Initializes the translation service with the available languages.
   */
  private initTranslateService() {
    const availableLangs = this.langs.map(
      (languageOption) => languageOption.value,
    );
    this.translocoService.setAvailableLangs(availableLangs);
  }

  /**
   * Sets the 'lang' attribute of the HTML element to the selected language.
   */
  private setHTMLAttribute() {
    this.renderer.setAttribute(
      this.document.querySelector('html'),
      'lang',
      this.selectedLang,
    );
  }
}
