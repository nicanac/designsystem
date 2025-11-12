const express = require('express');
const path = require('path');
const webpack = require('webpack');
const webpackConfig = require('../webpack.config');
const webpackDevMiddleware = require('webpack-dev-middleware');
const webpackHotMiddleware = require('webpack-hot-middleware');
var livereload = require("livereload");
var connectLiveReload = require("connect-livereload");

const iconsRegular = require('./data/icons-regular');
const iconsBrands = require('./data/icons-brands');
const iconsSolid = require('./data/icons-solid');
const iconsIllustrative = require('./data/icons-illustrative');
const users = require('./data/table-users');
const cars = require('./data/table-cars');
const product_data = require('./data/product-data');
const menuList = require('./data/menu-list');
const countries = require('./data/countries-data');

const liveReloadServer = livereload.createServer();
liveReloadServer.server.once("connection", () => {
    setTimeout(() => {
        liveReloadServer.refresh("/");
    }, 100);
});

const app = express();
const compiler = webpack(webpackConfig);
app.use(connectLiveReload());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.use(
    webpackDevMiddleware(compiler, {
        publicPath: webpackConfig.output.publicPath,
        stats: { colors: true },
    })
);
// Middleware to set the current path
app.use((req, res, next) => {
    res.locals.currentPath = req.path;
    next();
  });

  
app.use(webpackHotMiddleware(compiler));

app.use('/dist', express.static(path.join(__dirname, 'dist')));

// Définir les routes spécifiques en dehors de renderPage

const renderPage = (route, title, page, data) => {

        app.get(route, (_, res) => {
            res.render('index', { title, page, data });
        });
};

const routes = [
    { route: '/', title: 'Home', page: 'pages/home' },
    { route: '/accordion', title: 'Accordion', page: 'pages/accordion' },
    { route: '/app-layout-centered', title: 'App centered layout', page: 'pages/app-layout-centered' },
    { route: '/app-layout-sidebar', title: 'App sidebar layout', page: 'pages/app-layout-sidebar' },
    { route: '/buttons', title: 'Buttons', page: 'pages/buttons' },
    { route: '/nav', title: 'Nav', page: 'pages/navigation' },
    { route: '/app-name', title: 'App Name', page: 'pages/app-name'},
    { route: '/icons', title: 'Icons', page: 'pages/icons', data: {iconsRegular, iconsBrands, iconsSolid} },
    { route: '/illustrative-icons', title: 'Illustrative Icons', page: 'pages/illustrative-icons', data: {iconsIllustrative} },
    { route: '/image', title: 'Image', page: 'pages/image' },
    { route: '/infrabel-logo', title: 'Infrabel Logo', page: 'pages/infrabel-logo' },
    { route: '/action-button', title: 'Action Button', page: 'pages/action-button' },
    { route: '/action-menu', title: 'Action Menu', page: 'pages/action-menu' },
    { route: '/button', title: 'Button', page: 'pages/button' },
    { route: '/button-icon', title: 'Button Icon', page: 'pages/button-icon' },
    { route: '/button-link', title: 'Button Link', page: 'pages/button-link' },
    { route: '/button-placeholder', title: 'Button Placeholder', page: 'pages/button-placeholder' },
    { route: '/checkbox', title: 'Checkbox', page: 'pages/checkbox' },
    { route: '/checkbox-3-states', title: 'Checkbox 3 States', page: 'pages/checkbox-3-states' },
    { route: '/counter', title: 'Counter', page: 'pages/counter' },
    { route: '/date-time-picker', title: 'Date Time Picker', page: 'pages/date-time-picker' },
    { route: '/dropdown', title: 'Dropdown', page: 'pages/dropdown' },
    { route: '/file-upload', title: 'File Upload', page: 'pages/file-upload' },
    { route: '/input-text', title: 'Input Text', page: 'pages/input-text' },
    { route: '/input-wrapper', title: 'Input Wrapper', page: 'pages/input-wrapper' },
    { route: '/password-input', title: 'Password Input', page: 'pages/password-input' },
    { route: '/radio-button', title: 'Radio Button', page: 'pages/radio-button' },
    { route: '/search', title: 'Search', page: 'pages/search', data: {countries}  },
    { route: '/select-dropdown', title: 'Select Dropdown', page: 'pages/select-dropdown' },
    { route: '/slider', title: 'Slider', page: 'pages/slider' },
    { route: '/switch', title: 'Switch', page: 'pages/switch' },
    { route: '/textarea', title: 'Textarea', page: 'pages/textarea' },
    { route: '/breadcrumb', title: 'Breadcrumb', page: 'pages/breadcrumb' },
    { route: '/footer', title: 'Footer', page: 'pages/footer' },
    { route: '/language-switch', title: 'Language Switch', page: 'pages/language-switch' },
    { route: '/navigation-header', title: 'Navigation Header', page: 'pages/navigation-header', data: {menuList} },
    { route: '/navigation-side', title: 'Navigation Side', page: 'pages/navigation-side' },
    { route: '/pagination', title: 'Pagination', page: 'pages/pagination' },
    { route: '/pagination-table', title: 'Pagination Table', page: 'pages/pagination-table', data: {cars}  },
    { route: '/stepper', title: 'Stepper', page: 'pages/stepper' },
    { route: '/tabs', title: 'Tabs', page: 'pages/tabs' },
    { route: '/theme-switch', title: 'Theme Switch', page: 'pages/theme-switch' },
    { route: '/listbox', title: 'Listbox', page: 'pages/listbox' },
    { route: '/table', title: 'Table', page: 'pages/table', data: {users, product_data} },
    { route: '/table-bulk-actions', title: 'Table Bulk Actions', page: 'pages/table-bulk-actions', data: {users} },
    { route: '/table-drag-drop', title: 'Table Drag Drop', page: 'pages/table-drag-drop', data: {users} },
    { route: '/table-filters', title: 'Table Filters', page: 'pages/table-filters' },
    { route: '/table-styles', title: 'Table Styles', page: 'pages/table-styles', data: {users} },
    { route: '/accordion', title: 'Accordion', page: 'pages/accordion' },
    { route: '/accordion-faq', title: 'Accordion Faq', page: 'pages/accordion-faq' },
    { route: '/card', title: 'Card', page: 'pages/card' },
    { route: '/carousel', title: 'Carousel', page: 'pages/carousel' },
    { route: '/content-layout', title: 'Content Layout', page: 'pages/content-layout' },
    { route: '/tile', title: 'Tile', page: 'pages/tile' },
    { route: '/basket-dropdown', title: 'Basket Dropdown', page: 'pages/basket-dropdown' },
    { route: '/notifications-dropdown', title: 'Notifications Dropdown', page: 'pages/notifications-dropdown' },
    { route: '/popup-dialog', title: 'Popup Dialog', page: 'pages/popup-dialog' },
    { route: '/sheet-dialog', title: 'Sheet Dialog', page: 'pages/sheet-dialog' },
    { route: '/toaster', title: 'Toaster', page: 'pages/toaster' },
    { route: '/tooltip', title: 'Tooltip', page: 'pages/tooltip' },
    { route: '/avatar', title: 'Avatar', page: 'pages/avatar' },
    { route: '/badge', title: 'Badge', page: 'pages/badge' },
    { route: '/divider', title: 'Divider', page: 'pages/divider' },
    { route: '/loader', title: 'Loader', page: 'pages/loader' },
    { route: '/progress-bar', title: 'Progress Bar', page: 'pages/progress-bar' },
    { route: '/scrollbar', title: 'Scrollbar', page: 'pages/scrollbar' },
    { route: '/skeleton-loading', title: 'Skeleton Loading', page: 'pages/skeleton-loading' },
    { route: '/status-chip', title: 'Status Chip', page: 'pages/status-chip' },
    { route: '/symbols', title: 'Symbols', page: 'pages/symbols' },
    { route: '/tag', title: 'Tag', page: 'pages/tag' },
    { route: '/error-page-layout', title: 'Error Page Layout', page: 'pages/error-page-layout' },
    { route: '/view-toggle', title: 'View toggle', page: 'pages/view-toggle' },
];

routes.forEach(({ route, title, page, data = false }) => {
    renderPage(route, title, page, data);
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

