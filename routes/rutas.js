const express = require("express");
const app = express();

const dotenv = require("dotenv");
dotenv.config();

//conexión con la base de datos
const {connection} = require("../config.db");

const getData = (request, response) => {
    connection.query("SELECT * FROM tabla", 
    (error, results) => {
        if(error)
            throw error;
        response.status(200).json(results);
    });
};

//ruta
app.route("/data")
.get(getData);


const postData = (request, response) => {
    const {campo1, campo2, campo3, campo4} = request.body;
    connection.query("INSERT INTO tabla(campo1, campo2, campo3, campo4) VALUES (?,?,?,?) ", 
    [campo1, campo2, campo3, campo4],
    (error, results) => {
        if(error)
            throw error;
        response.status(201).json({"Item añadido correctamente": results.affectedRows});
    });
};

//ruta
app.route("/data")
.post(postData);


const delData = (request, response) => {
    const id = request.params.id;
    connection.query("Delete from tabla where id = ?", 
    [id],
    (error, results) => {
        if(error)
            throw error;
        response.status(201).json({"Item eliminado":results.affectedRows});
    });
};

//ruta
app.route("/data/:id")
.delete(delData);


module.exports = app;