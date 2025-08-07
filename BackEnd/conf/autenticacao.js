"use strict";
const mysql = require('mysql');
const cn = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',   
    database: 'nodemysql'});

 const   connectToDatabase =() => {
        cn.connect(function(err) {
            if (err){
                console.log('Erro qo conectar ao banco de dados:', err.stack);
                return;
            }
            console.log('Conectado ao bnco de dados com sucesso');
            return cn;
        });
    }
connectToDatabase();
