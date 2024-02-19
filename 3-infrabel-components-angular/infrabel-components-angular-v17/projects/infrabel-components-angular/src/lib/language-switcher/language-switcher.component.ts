import { CommonModule } from '@angular/common';
import { DropdownModule } from 'primeng/dropdown';
import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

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
  languages: Array<Language | string>;
  defaultLanguage: Language | string;
}

export const defaultConfig: AppLanguages = {
  languages: [Language.FR, Language.NL, Language.EN],
  defaultLanguage: Language.EN,
};

@Component({
  selector: 'inf-language-switcher',
  standalone: true,
  imports: [DropdownModule, CommonModule, FormsModule],
  templateUrl: './language-switcher.component.html',
  styleUrl: './language-switcher.component.scss',
})
export class LanguageSwitcherComponent implements OnInit {
  // @Output() change
  @Input() selectedLang: LanguageOption;
  private _langs: Array<LanguageOption>;
  get langs() {
    return this._langs;
  }

  // constructor() {
  // }
  @Input() set langs(val: Array<LanguageOption>) {
    this._langs = val.sort();
  }

  ngOnInit() {
    // if (!this._langs)
    //
    //   this.langs = defaultConfig.languages.
    //
    //     [
    //     {
    //       label: 'FR',
    //       value: 'fr',
    //     },
    //     {
    //       label: 'EN',
    //       value: 'en',
    //     },
    //     ,
    //     {
    //       label: 'FR',
    //       value: 'fr',
    //     },
    //   ];
  }
  changeLang(e: any) {}
}
