const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://abhi_rox:abhiram67@cluster0.gtoftvv.mongodb.net/?appName=Cluster0")

    .then(() => {
        console.log('Connected to MongoDB')
    })
    .catch(() => {
        console.log('Connected')
    })
    .catch((err) => {
        console.log('err')
    })