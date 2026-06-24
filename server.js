import express from 'express'; // imporamos libreria para utilizar express

const app = express(); // creamos el servidor

app.use(express.json()); // permite leer datos en json

let users = [];

app.get('/users', (req, res) => {
    res.json(users);
});

app.post('/users', (req, res) => {
    const user = req.body;

    users.push(user);

    res.json(user);
});

app.listen(3000, () => {
    console.log('Servidor en http://localhost:3000');
});