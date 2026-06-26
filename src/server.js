const express = require('express');
const bodyparser = require('body-parser');
const api = require('./api');


const port = 3000;
const app = express();

app.listen(port,function(){
    console.log("Server is listening at port: +port");

});

app.use(bodyparser.urlencoded({extended:true}));

app.use(bodyparser.json());

app.use('/api',api);
