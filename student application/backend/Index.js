const express = require("express")
require("./Connection")
const stuModel=require("./models/studentmodel")
const { get } = require("mongoose")
var cors = require('cors')

const app = express()

//middleware
app.use(express.json())
app.use(cors())

//api
app.get('/', (req, res) => {
  res.send('Hello world')
})

app.get("/sample", (req, res) => {
  res.send("Sample message");
});

app.post("/add", async(req, res) => {
  await stuModel(req.body).save()
  res.send("data added")
})

app.get("/view", async (req, res) => {
  var data = await stuModel.find()
  res.send(data)
})

app.delete("/remove/:id", async (req, res) => {
  await stuModel.findByIdAndDelete(req.params.id);
  res.send("data deleted");
})

app.put("/edit/:id", async (req, res) => {
  await stuModel.findByIdAndUpdate(req.params.id, req.body);
  res.send("data updated")
})


app.listen(3010, () => {
  console.log("Server is running")
})