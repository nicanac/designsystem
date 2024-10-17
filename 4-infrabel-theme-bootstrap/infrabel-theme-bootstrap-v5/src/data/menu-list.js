const menuList = [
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
            label: 'Show all',
            url: '/',
            isLink: true,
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
    items: [
      {
        label: 'Some subItem group 1',
        items: [
          { label: 'External link', url: 'https://infrabel.be' },
          { label: 'External link', url: 'https://infrabel.be' },
          {
            label: 'Active internal link',
            url: '/header-navigation',
            isActive: true,
          },
          { label: 'External link', url: 'https://infrabel.be' },
          { label: 'External link', url: 'https://infrabel.be' },
          { label: 'External link', url: 'https://infrabel.be' },
          { label: 'External link', url: 'https://infrabel.be' },
          { label: 'External link', url: 'https://infrabel.be' },
          { label: 'External link', url: 'https://infrabel.be' },
          { label: 'External link', url: 'https://infrabel.be' },
          {
            label: 'Show all',
            url: '/header-navigation',
            isLink: true,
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
            isActive: true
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
            label: 'Show all',
            url: '/',
            isLink: true,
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
          { label: 'lectus ut 3.1', url: '/'},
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
  }
]

module.exports = menuList;
