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

app.use(webpackHotMiddleware(compiler));

app.use('/dist', express.static(path.join(__dirname, 'dist')));

app.get('/', (req, res) => {
    res.render('index', { title: 'Home', page: 'pages/home' });
});

app.get('/accordion', (req, res) => {
    res.render('index', { title: 'Accordion', page: 'pages/accordion' });
});

app.get('/buttons', (req, res) => {
    res.render('index', { title: 'Buttons', page: 'pages/buttons' });
});
app.get('/nav', (req, res) => {
    res.render('index', { title: 'Buttons', page: 'pages/navigation' });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
