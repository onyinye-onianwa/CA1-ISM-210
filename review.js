const express = require('express')
const mongoose = require('mongoose')
const app = express()
const PORT = 3000
const errorMSG = {}
const status = {}
app.use(express.urlencoded({extended:true}))

mongoose.connect('mongodb://onianwaonyinye4_db_user:mtnx6rDgQsUkHxKV@ac-mnwpvna-shard-00-00.we7mmv8.mongodb.net:27017,ac-mnwpvna-shard-00-01.we7mmv8.mongodb.net:27017,ac-mnwpvna-shard-00-02.we7mmv8.mongodb.net:27017/?ssl=true&replicaSet=atlas-11kosz-shard-0&authSource=admin&appName=Cluster0')
    .then(() => console.log("We're looking good"))
    .catch(err => console.log("Problem", err))
const kittySchema = new mongoose.Schema({username:String})
const kitten = new mongoose.model('Kitten', kittySchema)

app.get("/api/server/status", (req,res) =>{
status.msg = "Server is up and ready";
res.json(status)
})

app.post("/api/submit-cat", async(req,res) => {
main(req.body)
console.log(req.body)

res.json("Your cat has been sent to space")
})

app.listen(PORT, ()=> {
console.log("API is listening on Port: ", PORT)
})

async function main(kitkat) {
    const kitty1 = new kitten(kitkat)
    console.log(kitty1)
    kitty1.save()
}