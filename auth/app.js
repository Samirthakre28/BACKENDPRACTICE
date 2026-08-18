const cookieParser = require('cookie-parser');
const express = require('express');
const bcrypt = require('bcrypt');

const app = express();

app.use(cookieParser());

app.get('/', (req, res) => {
    res.cookie('name', 'sam');
    res.send('Cookie set');
});

app.get('/get', async (req, res) => {
    const password = "sam123";

    const hashedPassword = await bcrypt.hash(password, 10);

    console.log(hashedPassword);

    res.send(hashedPassword);
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});