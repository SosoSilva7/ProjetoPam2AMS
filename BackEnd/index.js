const express = require('express');
const app = express();
const port = 3000;

// rotas (get, post, put, delete
//raiz
app.get('/', (req, res) => {
    res.send('Hello World!');// ou res.json({"text": "Hello World"});
});

//rota users
app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});