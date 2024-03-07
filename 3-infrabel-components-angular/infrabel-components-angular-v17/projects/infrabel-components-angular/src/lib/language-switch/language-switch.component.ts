import { CommonModule, DOCUMENT } from '@angular/common';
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
import { TranslateService } from '@ngx-translate/core';
import { PrimeNGConfig } from 'primeng/api';
import { DropdownModule } from 'primeng/dropdown';
import { InfUtils } from './../inf-utils';
import { filter } from 'rxjs';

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
  imports: [DropdownModule, CommonModule, FormsModule],
  providers: [TranslateService],
  templateUrl: './language-switch.component.html',
  styleUrl: './language-switch.component.scss',
})
export class LanguageSwitchComponent implements OnInit {
  @Output() onChangeLanguage: EventEmitter<string> = new EventEmitter();
  @Input() selectedLang: string;

  private transMetaTitle = 'meta.title';
  private transMetaDesc = 'meta.description';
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
    if (!this.selectedLang) this.selectedLang = defaultConfig.defaultLanguage;
    if (!this.langs) this.langs = defaultConfig.languages;

    this.initTranslateService();
    this.changeLang();
  }
  changeLang() {
    this.translate.use(this.selectedLang);
    this.translate.setDefaultLang(this.selectedLang);
    this.onChangeLanguage.emit(this.selectedLang);
    this.setMetaTitleAndDescription();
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
  }

  private setHTMLAttribute() {
    this.renderer.setAttribute(
      this.document.querySelector('html'),
      'lang',
      this.selectedLang,
    );
  }

  private setMetaTitleAndDescription() {
    this.translate
      .stream(this.transMetaTitle)
      .pipe(filter((x) => x !== this.transMetaTitle))
      .pipe(this.destroy$())
      .subscribe((res: string) => {
        const contentTitle = res;
        const contentDesc = this.translate.instant(this.transMetaDesc);
        this.titleService.setTitle(contentTitle);
        this.meta.updateTag({ name: 'description', content: contentDesc });
      });
  }
}
