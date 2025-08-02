const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const todoSchema = new mongoose.Schema({
    text:{
        type: String,
        required: true,
        trim: true,//remove spaces at beggining and at the end 
    },
});

module.exports = mongoose.model("toDo", todoSchema);