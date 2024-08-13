const express = require('express');
const path = require('path');
const webpack = require('webpack');
const webpackConfig = require('../webpack.config');
const webpackDevMiddleware = require('webpack-dev-middleware');
const webpackHotMiddleware = require('webpack-hot-middleware');
var livereload = require("livereload");
var connectLiveReload = require("connect-livereload");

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

const renderPage = (route, title, page) => {
    app.get(route, (_, res) => {
        res.render('index', { title, page });
    });
};

const routes = [
    { route: '/', title: 'Home', page: 'pages/home' },
    { route: '/accordion', title: 'Accordion', page: 'pages/accordion' },
    { route: '/buttons', title: 'Buttons', page: 'pages/buttons' },
    { route: '/nav', title: 'Buttons', page: 'pages/navigation' },
    { route: '/app-name', title: 'Buttons', page: 'pages/app-name'},
    { route: '/icons', title: 'Buttons', page: 'pages/icons' },
    { route: '/illustrative-icons', title: 'Buttons', page: 'pages/illustrative-icons' },
    { route: '/image', title: 'Buttons', page: 'pages/image' },
    { route: '/infrabel-logo', title: 'Buttons', page: 'pages/infrabel-logo' },
    { route: '/action-button', title: 'Buttons', page: 'pages/action-button' },
    { route: '/action-menu', title: 'Buttons', page: 'pages/navigation' },
    { route: '/button', title: 'Buttons', page: 'pages/button' },
    { route: '/button-icon', title: 'button-icon', page: 'pages/button-icon' },
    { route: '/button-link', title: 'button-link', page: 'pages/button-link' },
    { route: '/checkbox', title: 'checkbox', page: 'pages/checkbox' },
    { route: '/checkbox-3-states', title: 'checkbox-3-states', page: 'pages/checkbox-3-states' },
    { route: '/counter', title: 'counter', page: 'pages/counter' },
    { route: '/date-time-picker', title: 'date-time-picker', page: 'pages/date-time-picker' },
    { route: '/dropdown', title: 'Buttons', page: 'pages/dropdown' },
    { route: '/file-upload', title: 'file-upload', page: 'pages/file-upload' },
    { route: '/input-text', title: 'input-text', page: 'pages/input-text' },
    { route: '/input-wrapper', title: 'input-wrapper', page: 'pages/input-wrapper' },
    { route: '/password-input', title: 'password-input', page: 'pages/password-input' },
    { route: '/radio-button', title: 'radio-button', page: 'pages/navigaradio-buttontion' },
    { route: '/search', title: 'search', page: 'pages/search' },
    { route: '/select-dropdown', title: 'select-dropdown', page: 'pages/select-dropdown' },
    { route: '/slider', title: 'slider', page: 'pages/slider' },
    { route: '/switch', title: 'switch', page: 'pages/switch' },
    { route: '/textarea', title: 'textarea', page: 'pages/textarea' },
    { route: '/breadcrumb', title: 'breadcrumb', page: 'pages/breadcrumb' },
    { route: '/footer', title: 'footer', page: 'pages/footer' },
    { route: '/language-switch', title: 'language-switch', page: 'pages/language-switch' },
    { route: '/navigation-header', title: 'navigation-header', page: 'pages/navigation-header' },
    { route: '/navigation-side', title: 'navigation-side', page: 'pages/navigation-side' },
    { route: '/pagination', title: 'pagination', page: 'pages/pagination' },
    { route: '/pagination-table', title: 'pagination-table', page: 'pages/pagination-table' },
    { route: '/tabs', title: 'tabs', page: 'pages/tabs' },
    { route: '/theme-switch', title: 'theme-switch', page: 'pages/theme-switch' },
    { route: '/listbox', title: 'listbox', page: 'pages/listbox' },
    { route: '/table', title: 'table', page: 'pages/table' },
    { route: '/table-bulk-actions', title: 'table-bulk-actions', page: 'pages/table-bulk-actions' },
    { route: '/table-drag-drop', title: 'table-drag-drop', page: 'pages/table-drag-drop' },
    { route: '/table-filters', title: 'table-filters', page: 'pages/table-filters' },
    { route: '/accordion', title: 'accordion', page: 'pages/accordion' },
    { route: '/accordion-faq', title: 'accordion-faq', page: 'pages/accordion-faq' },
    { route: '/card', title: 'card', page: 'pages/card' },
    { route: '/carousel', title: 'carousel', page: 'pages/carousel' },
    { route: '/content-layout', title: 'content-layout', page: 'pages/content-layout' },
    { route: '/tile', title: 'tile', page: 'pages/tile' },
    { route: '/basket-dropdown', title: 'basket-dropdown', page: 'pages/basket-dropdown' },
    { route: '/notifications-dropdown', title: 'notifications-dropdown', page: 'pages/notifications-dropdown' },
    { route: '/popup-dialog', title: 'popup-dialog', page: 'pages/popup-dialog' },
    { route: '/sheet-dialog', title: 'sheet-dialog', page: 'pages/sheet-dialog' },
    { route: '/toaster', title: 'toaster', page: 'pages/toaster' },
    { route: '/tooltip', title: 'tooltip', page: 'pages/tooltip' },
    { route: '/avatar', title: 'avatar', page: 'pages/avatar' },
    { route: '/badge', title: 'badge', page: 'pages/badge' },
    { route: '/divider', title: 'divider', page: 'pages/divider' },
    { route: '/loader', title: 'loader', page: 'pages/loader' },
    { route: '/progress-bar', title: 'progress-bar', page: 'pages/progress-bar' },
    { route: '/scrollbar', title: 'scrollbar', page: 'pages/scrollbar' },
    { route: '/skeleton-loading', title: 'skeleton-loading', page: 'pages/skeleton-loading' },
    { route: '/status-chip', title: 'status-chip', page: 'pages/status-chip' },
    { route: '/tag', title: 'tag', page: 'pages/tag' },
    { route: '/error-page-layout', title: 'error-page-layout', page: 'pages/error-page-layout' },
];

routes.forEach(({ route, title, page }) => {
    renderPage(route, title, page);
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
