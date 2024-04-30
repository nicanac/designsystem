import { Component, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { envMapper } from 'src/app/app.component';
import { ConfigService, Environment } from 'src/app/services/config.service';
import {
  AppnameLogoComponent,
  EnvDirective,
  EnvironmentGroup,
  InfMegaMenuItem,
  LanguageSwitchComponent,
  MegaMenuComponent,
  ThemeSwitchComponent,
} from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'sub-navigation',
  standalone: true,
  imports: [
    EnvDirective,
    LanguageSwitchComponent,
    MegaMenuComponent,
    ThemeSwitchComponent,
    AppnameLogoComponent,
    TranslateModule,
  ],
  templateUrl: './sub-navigation.component.html',
  styleUrl: './sub-navigation.component.scss',
})
export class SubNavigationComponent implements OnInit {
  envGroup: EnvironmentGroup;
  envName: Environment;
  items: InfMegaMenuItem[];

  constructor(private config: ConfigService) {
    this.envName = this.config.envName;
    this.envGroup = envMapper[this.envName];
  }

  ngOnInit() {
    this.items = [
      {
        label: 'Root item',
        summaryIcon: 'far fa-camera',
        summaryText: 'app.faqText',
        summaryBtnText: 'app.viewAll',
        summaryBtnUrl: '/sub-navigation',
        items: [
          {
            label: 'Some subItem group 1',
            items: [
              {
                label: 'Active internal link',
                url: '/sub-navigation',
                icon: 'far fa-sun',
              },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'Show all', url: 'https://infrabel.be' },
            ],
          },
          {
            label: 'Some subItem group 2',
            items: [
              { label: 'Lorem ipsum 2.1', url: '/' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'Lorem ipsum 2.2', url: '/' },
            ],
          },

          {
            label: 'Some subItem group 3',
            items: [
              { label: 'Lorem ipsum 3.1', url: '/' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'Lorem ipsum 3.2', url: '/' },
            ],
          },
          {
            label: 'Some subItem group 4',
            items: [
              { label: 'Lorem ipsum 4.1', url: '/' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'Lorem ipsum 4.2', url: '/' },
            ],
          },
          {
            label: 'Some subItem group 5',
            items: [
              {
                label: 'Active internal link',
                url: '/sub-navigation',
                icon: 'far fa-sun',
              },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'Show all', url: 'https://infrabel.be' },
            ],
          },
          {
            label: 'Some subItem group 6',
            items: [
              { label: 'Lorem ipsum 2.1', url: '/' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'Lorem ipsum 2.2', url: '/' },
            ],
          },

          {
            label: 'Some subItem group 7',
            items: [
              { label: 'Lorem ipsum 3.1', url: '/' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'Lorem ipsum 3.2', url: '/' },
            ],
          },
          {
            label: 'Some subItem group 8',
            items: [
              { label: 'Lorem ipsum 4.1', url: '/' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'External link', url: 'https://infrabel.be' },
              { label: 'Lorem ipsum 4.2', url: '/' },
            ],
          },
        ],
      },

      {
        label: 'External link',
        url: 'https://infrabel.be',
      },

      {
        label: 'Internal link',
        url: '/header-navigation',
      },
      {
        label: 'Dolor sit',
        summaryText: 'This is some summary',
        items: [
          {
            label: 'Dolor sit 1',
            items: [
              { label: 'Dolor sit 1.1', url: '/' },
              { label: 'Dolor sit 1.2', url: '/' },
            ],
          },
          {
            label: 'Dolor sit 2',
            items: [
              { label: 'Dolor sit 2.1', url: '/' },
              { label: 'Dolor sit 2.2', url: '/' },
            ],
          },
          {
            label: 'Dolor sit 3',
            items: [
              { label: 'Dolor sit 3.1', url: '/' },
              { label: 'Dolor sit 3.2', url: '/' },
            ],
          },
          {
            label: 'Dolor sit 4',
            items: [
              { label: 'Dolor sit 4.1', url: '/' },
              { label: 'Dolor sit 4.2', url: '/' },
            ],
          },
          {
            label: 'Dolor sit 5',
            items: [
              { label: 'Dolor sit 5.1', url: '/' },
              { label: 'Dolor sit 5.2', url: '/' },
            ],
          },
          {
            label: 'Dolor sit 6',
            items: [
              { label: 'Dolor sit 6.1', url: '/' },
              { label: 'Dolor sit 6.2', url: '/' },
            ],
          },
        ],
      },
      {
        label: 'Adipiscing',
        items: [
          {
            label: 'Adipiscing 1',
            items: [
              { label: 'Adipiscing 1.1', url: '/' },
              { label: 'Adipiscing 1.2', url: '/' },
            ],
          },
          {
            label: 'Adipiscing 2',
            items: [
              { label: 'Adipiscing 2.1', url: '/' },
              { label: 'Adipiscing 2.2', url: '/' },
            ],
          },
          {
            label: 'Adipiscing 3',
            items: [
              { label: 'Adipiscing 3.1', url: '/' },
              { label: 'Adipiscing 3.2', url: '/' },
            ],
          },
          {
            label: 'Adipiscing 4',
            items: [
              { label: 'Adipiscing 4.1', url: '/' },
              { label: 'Adipiscing 4.2', url: '/' },
            ],
          },
        ],
      },
      {
        label: 'lectus ut',
        items: [
          {
            label: 'lectus ut 1',
            items: [
              { label: 'lectus ut 1.1', url: '/' },
              { label: 'lectus ut 1.2', url: '/' },
            ],
          },
          {
            label: 'lectus ut 2',
            items: [
              { label: 'lectus ut 2.1', url: '/' },
              { label: 'lectus ut 2.2', url: '/' },
            ],
          },
          {
            label: 'lectus ut 3',
            items: [
              { label: 'lectus ut 3.1' },
              { label: 'lectus ut 3.2', url: '/' },
            ],
          },
          {
            label: 'Technology 4',
            items: [
              { label: 'lectus ut 4.1', url: '/' },
              { label: 'lectus ut 4.2', url: '/' },
            ],
          },
        ],
      },
      {
        label: 'Amet consectetur',
        summaryText: 'This is some summary',
        items: [
          {
            label: 'Amet consectetur 1',
            items: [
              { label: 'Amet consectetur 1.1', url: '/' },
              { label: 'Amet consectetur 1.2', url: '/' },
            ],
          },
          {
            label: 'Amet consectetur 2',
            items: [
              { label: 'Amet consectetur 2.1', url: '/' },
              { label: 'Amet consectetur 2.2', url: '/' },
            ],
          },
          {
            label: 'Amet consectetur 3',
            items: [
              { label: 'Amet consectetur 3.1', url: '/' },
              { label: 'Amet consectetur 3.2', url: '/' },
            ],
          },
          {
            label: 'Amet consectetur 4',
            items: [
              { label: 'Amet consectetur 4.1', url: '/' },
              { label: 'Amet consectetur 4.2', url: '/' },
            ],
          },
          {
            label: 'Amet consectetur 5',
            items: [
              { label: 'Amet consectetur 5.1', url: '/' },
              { label: 'Amet consectetur 5.2', url: '/' },
            ],
          },
          {
            label: 'Amet consectetur 6',
            items: [
              { label: 'Amet consectetur 6.1', url: '/' },
              { label: 'Amet consectetur 6.2', url: '/' },
            ],
          },
        ],
      },
      {
        label: 'elit',
        items: [
          {
            label: 'Elit 1',
            items: [
              { label: 'Elit 1.1', url: '/' },
              { label: 'Elit 1.2', url: '/' },
            ],
          },
          {
            label: 'Elit 2',
            items: [
              { label: 'Elit 2.1', url: '/' },
              { label: 'Elit 2.2', url: '/' },
            ],
          },
          {
            label: 'Elit 3',
            items: [
              { label: 'Elit 3.1', url: '/' },
              { label: 'Elit 3.2', url: '/' },
            ],
          },
          {
            label: 'Elit 4',
            items: [
              { label: 'Elit 4.1', url: '/' },
              { label: 'Elit 4.2', url: '/' },
            ],
          },
        ],
      },
      {
        label: 'Vestibulum mollis',
        items: [
          {
            label: 'Vestibulum mollis 1',
            items: [
              { label: 'Vestibulum mollis 1.1', url: '/' },
              { label: 'Vestibulum mollis 1.2', url: '/' },
            ],
          },
          {
            label: 'Vestibulum mollis 2',
            items: [
              { label: 'Vestibulum mollis 2.1', url: '/' },
              { label: 'Vestibulum mollis 2.2', url: '/' },
            ],
          },
          {
            label: 'Vestibulum mollis 3',
            items: [
              { label: 'Vestibulum mollis 3.1' },
              { label: 'Vestibulum mollis 3.2', url: '/' },
            ],
          },
          {
            label: 'Technology 4',
            items: [
              { label: 'Vestibulum mollis 4.1', url: '/' },
              { label: 'Vestibulum mollis 4.2', url: '/' },
            ],
          },
        ],
      },
    ];
  }
}
