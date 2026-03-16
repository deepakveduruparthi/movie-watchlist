
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/moviewatchlist")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err))

const movieSchema = new mongoose.Schema({
name:String,
genre:String,
rating:Number,
status:String
})

const Movie = mongoose.model("Movie",movieSchema)

app.post("/movies", async(req,res)=>{
const movie = new Movie(req.body)
await movie.save()
res.json(movie)
})

app.get("/movies", async(req,res)=>{
const movies = await Movie.find()
res.json(movies)
})

app.delete("/movies/:id", async(req,res)=>{
await Movie.findByIdAndDelete(req.params.id)
res.send("Movie deleted")
})

app.listen(3000,()=>{
console.log("Server running on port 3000")
})
