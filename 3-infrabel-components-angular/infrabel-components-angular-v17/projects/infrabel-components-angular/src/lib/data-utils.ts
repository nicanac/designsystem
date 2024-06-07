import { MenuItem } from 'primeng/api';
import { User, ShoppingBasketItem, InfMenuItem } from '../public-api';
import { TranslateService } from '@ngx-translate/core';
const randomDate = (start: Date, end: Date) =>
  new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
export const catalogItems: MenuItem[] = [
  {
    label: 'ICT',
    url: 'https://servicecatalog.infrabel.be/web/',
  },
  {
    label: 'Current link',
    url: '/header-navigation',
  },
];

export const searchDataToFilter = [
  'Search',
  'Infrabel',
  'abcdefghijklmnopqrstuvwxyz',
];

export const shoppingBasketItems: ShoppingBasketItem[] = [
  <ShoppingBasketItem>{
    id: Math.random().toString(36).substring(2),
    title: 'Shopping basket item',
    description: 'This is some description',
    icon: 'far fa-train',
    numberOfItems: 1,
    maxNumberOfItems: 1,
  },
  <ShoppingBasketItem>{
    id: Math.random().toString(36).substring(2),
    title: 'Multipliable shopping basket item',
    description: 'You can add multiple items of this SB item.',
    icon: 'far fa-train',
    numberOfItems: 2,
    maxNumberOfItems: 10,
  },
];

export const user: User = {
  fullname: 'John Doe',
};

export const userMenuItems = (translate: TranslateService) => [
  {
    label: translate.instant('app.preferences'),
    url: 'https://infrabel.be',
    icon: 'far fa-cog',
  },
  {
    label: translate.instant('app.logout'),
    url: 'https://infrabel.be',
    icon: 'fa fa-sign-out',
  },
];
//
// export const faqItems: FaqItem[] = [
//   {
//     title: 'app.faq',
//     description: 'app.faqText',
//   },
//   {
//     title: 'app.faq',
//     description: 'app.faqText',
//   },
//   {
//     title: 'app.faq',
//     description: 'app.faqText',
//   },
// ];
export const randomNotifications = [
  {
    id: Math.random().toString(36).substring(2),
    time: randomDate(new Date(2012, 0, 1), new Date()),
    title: 'Notification with RouterLink',
    description: 'app.notificationText',
    icon: 'far fa-sun',
    url: '/header-navigation',
  },
  {
    id: Math.random().toString(36).substring(2),
    time: randomDate(new Date(2012, 0, 1), new Date()),
    title: 'Notification with url',
    description: 'app.notificationText',
    icon: 'far fa-bell',
    url: 'https://infrabel.be',
  },
  {
    id: Math.random().toString(36).substring(2),
    time: randomDate(new Date(2012, 0, 1), new Date()),
    title: 'Notification as actionButton',
    description: 'app.notificationText',
    icon: 'far fa-sun',
  },
];
export const subnavItems: InfMenuItem[] = [
  {
    label: 'Products',
    items: [
      {
        label: 'Laptops',
        items: [
          { label: 'Gaming Laptops', url: '/' },
          { label: 'Business Laptops', url: '/' },
          { label: 'Ultra-thin Laptops', url: '/' },
          { label: 'Convertible Laptops', url: '/' },
          { label: 'Professional Laptops', url: '/' },
          {
            label: 'app.showAll',
            url: '/',
            isShowAll: true,
          },
        ],
      },
      {
        label: 'Smartphones',
        items: [
          { label: 'Android Phones', url: '/' },
          { label: 'iOS Phones', url: '/' },
          { label: 'Budget Phones', url: '/' },
          { label: 'Flagship Phones', url: '/' },
          { label: 'Rugged Phones', url: '/' },
        ],
      },
      {
        label: 'Tablets',
        items: [
          { label: 'Android Tablets', url: '/' },
          { label: 'iPad & iOS Tablets', url: '/' },
          { label: 'Windows Tablets', url: '/' },
          { label: '2-in-1 Tablets', url: '/' },
          { label: 'Educational Tablets', url: '/' },
        ],
      },
      {
        label: 'Accessories',
        items: [
          { label: 'Keyboards & Mice', url: '/' },
          { label: 'Headphones', url: '/' },
          { label: 'Phone Cases', url: '/' },
          { label: 'Chargers & Cables', url: '/' },
          { label: 'Screen Protectors', url: '/' },
        ],
      },
      {
        label: 'Services',
        items: [
          { label: 'Device Repair', url: '/' },
          { label: 'Technical Support', url: '/' },
          { label: 'Warranty Information', url: '/' },
          { label: 'Trade-in Services', url: '/' },
          { label: 'Installation Services', url: '/' },
        ],
      },
    ],
  },
  {
    label: 'Root item',
    icon: 'far fa-camera',
    summaryIcon: 'far fa-camera',
    summaryText: 'app.faqText',
    summaryBtnText: 'app.viewAll',
    summaryBtnUrl: '/header-navigation',
    items: [
      {
        label: 'Some subItem group 1',
        items: [
          {
            label: 'Active internal link',
            url: '/header-navigation',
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
          {
            label: 'app.showAll',
            url: '/header-navigation',
            isShowAll: true,
          },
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
            url: '/header-navigation',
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
          {
            label: 'app.showAll',
            url: '/',
            isShowAll: true,
          },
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
    ],
  },

  {
    label: 'Dolor sit',
    summaryText: 'This is some summary',
    items: [
      {
        label: 'Dolor sit 1',
        items: [
          { label: 'Dolor sit 1.1 with zy for search', url: '/' },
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
    label: 'Current Link with icon',
    icon: 'far fa-camera',
    url: '/header-navigation',
  },
  {
    label: 'External link',
    url: 'https://infrabel.be',
  },
];
