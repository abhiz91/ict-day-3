const mongoose = require('mongoose')

const schema = mongoose.Schema({
    name: String,
    age: Number,
    department: String,
    year: Number

})

const studentmodel = mongoose.model("student", schema)
module.exports=studentmodel