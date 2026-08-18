import express from 'express';
import morgan from 'morgan';

const app = express();

app.use(morgan('dev'));

app.use('/', function (req, res, next) {
    console.log("Middleware executed");
    next();
});

app.get('/', function (req, res) {
    res.send("Hello from server");
});

export default app;