import { CommonModule, DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  Inject,
  Input,
  OnInit,
  Output,
  Renderer2,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LangChangeEvent, TranslateService } from '@ngx-translate/core';
import { PrimeNGConfig } from 'primeng/api';
import { DropdownModule } from 'primeng/dropdown';
import { InfUtils } from './../inf-utils';
import { PositionDirective } from '../position/position.directive';

export interface LanguageOption {
  label: string;
  value: string;
}

export enum Language {
  EN = 'en',
  FR = 'fr',
  NL = 'nl',
}

export interface AppLanguages {
  languages: Array<LanguageOption>;
  defaultLanguage: Language | string;
}

export const defaultConfig: AppLanguages = {
  languages: [
    { label: 'English', value: Language.EN },
    { label: 'Français', value: Language.FR },
    { label: 'Nederlands', value: Language.NL },
  ],
  defaultLanguage: Language.EN,
};

@Component({
  selector: 'inf-language-switch',
  standalone: true,
  imports: [CommonModule, DropdownModule, FormsModule, PositionDirective],
  providers: [TranslateService],
  templateUrl: './language-switch.component.html',
  styleUrl: './language-switch.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSwitchComponent implements OnInit {
  @Output() onChangeLanguage: EventEmitter<string> = new EventEmitter();
  @Input() context: any = null;

  private _langs: Array<LanguageOption>;
  private _selectedLang: string;
  private destroy$ = InfUtils.destroy();

  constructor(
    private translate: TranslateService,
    private primengConfig: PrimeNGConfig,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: any,
    public el: ElementRef,
  ) {}

  get selectedLang() {
    return this._selectedLang;
  }

  get langs() {
    return this._langs;
  }

  @Input() set langs(val: Array<LanguageOption>) {
    this._langs = val.sort((a, b) =>
      a.label < b.label ? -1 : a.label > b.label ? 1 : 0,
    );
  }
  @Input() set selectedLang(val: string) {
    this._selectedLang = val;
    this.changeLang();
  }

  ngOnInit() {
    if (!this.selectedLang) this.selectedLang = defaultConfig.defaultLanguage;
    if (!this.langs) this.langs = defaultConfig.languages;

    this.initTranslateService();
    this.changeLang();
  }

  changeLang() {
    this.translate.use(this.selectedLang);
    this.translate.setDefaultLang(this.selectedLang);
    this.onChangeLanguage.emit(this.selectedLang);
    this.setHTMLAttribute();
  }

  private initTranslateService() {
    this.translate.addLangs(
      this.langs.map((languageOption) => languageOption.value),
    );
    this.translate
      .stream('primeng')
      .pipe(this.destroy$())
      .subscribe((translation) => {
        this.primengConfig.setTranslation(translation);
      });

    // If multiple language switchs on the app, they should be updated each time one of them changes the lang
    this.translate.onLangChange
      .pipe(this.destroy$())
      .subscribe(({ lang }: LangChangeEvent) => {
        if (this._selectedLang !== lang) {
          this._selectedLang = lang;
        }
      });
  }

  private setHTMLAttribute() {
    this.renderer.setAttribute(
      this.document.querySelector('html'),
      'lang',
      this.selectedLang,
    );
  }
}
