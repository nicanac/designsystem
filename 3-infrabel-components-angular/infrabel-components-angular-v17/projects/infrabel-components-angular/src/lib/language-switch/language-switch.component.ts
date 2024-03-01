import { CommonModule, DOCUMENT } from '@angular/common';
import { HttpBackend } from '@angular/common/http';
import {
  Component,
  EventEmitter,
  Inject,
  Input,
  OnInit,
  Output,
  Renderer2,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import {
  TranslateLoader,
  TranslateService,
  TranslateStore,
} from '@ngx-translate/core';
import { MultiTranslateHttpLoader } from 'ngx-translate-multi-http-loader';
import { PrimeNGConfig } from 'primeng/api';
import { DropdownModule } from 'primeng/dropdown';
import { InfUtils } from './../inf-utils';

export interface LanguageOption {
  label: string;
  value: string;
}

export enum Language {
  EN = 'en',
  FR = 'fr',
  NL = 'nl',
}

interface AppLanguages {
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
  imports: [DropdownModule, CommonModule, FormsModule],
  providers: [TranslateService],
  templateUrl: './language-switch.component.html',
  styleUrl: './language-switch.component.scss',
})
export class LanguageSwitchComponent implements OnInit {
  @Output() onChangeLanguage: EventEmitter<string> = new EventEmitter();
  @Input() selectedLang: string;

  private _langs: Array<LanguageOption>;
  private destroy$ = InfUtils.destroy();
  constructor(
    private translate: TranslateService,
    private titleService: Title,
    private meta: Meta,
    private primengConfig: PrimeNGConfig,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: any,
  ) {}
  get langs() {
    return this._langs;
  }

  @Input() set langs(val: Array<LanguageOption>) {
    this._langs = val.sort((a, b) =>
      a.label < b.label ? -1 : a.label > b.label ? 1 : 0,
    );
  }

  ngOnInit() {
    if (!this.selectedLang) this.selectedLang = Language.FR;
    if (!this._langs) this.langs = defaultConfig.languages;

    this.translate.addLangs(this.langs.map((x) => x.value));

    this.translate
      .stream('primeng')
      .pipe(this.destroy$())
      .subscribe((x) => {
        this.primengConfig.setTranslation(x);
      });
  }
  changeLang(e?: any) {
    this.translate.use(this.selectedLang);
    this.translate.setDefaultLang(this.selectedLang);
    this.onChangeLanguage.emit(this.selectedLang);
    this.setHTMLAttribute();
  }
  private setHTMLAttribute() {
    this.renderer.setAttribute(
      this.document.querySelector('html'),
      'lang',
      this.selectedLang,
    );
  }
}
