import dns from 'dns'
dns.setServers(['8.8.8.8', '1.1.1.1']);

import express from 'express'
import dotenv from 'dotenv'
import connectDB from './db/db.js'
import noteModel from './models/note.model.js';

const app = express()
app.use(express.json())

dotenv.config()

connectDB()

// ========CREATE======

app.post('/create-post', async (req, res) => {
    const data = req.body
    console.log("data==========>", data);

    await noteModel.create({
        title: data.title,
        description: data.description
    })

    res.status(200).json({
        message: "post created successfully!"
    })
})

// ========READ======

app.get('/read-post', async (req, res) => {

    const posts = await noteModel.find()
    console.log("all post====>", req.body);

    res.status(200).json({
        message: "Post Fetched successfully!",
        allPost: posts
    })
})

// ========UPDATE=======

app.put('/update-post/:id', async (req, res) => {
    const id = req.params.id

    const { title, description } = req.body

    await noteModel.findOneAndUpdate({ _id: id }, { title: title, description: description })

    res.status(200).json({
        message: "Post updated successfully!"
    })
})

// ========Delete=======

app.delete('/delete-post/:id', async (req, res) => {
    const id = req.params.id

    await noteModel.findOneAndDelete({
        _id: id
    })

    res.status(200).json({
        message: "Post deleted Successfully!"
    })
})



app.listen(process.env.PORT, () => {
    console.log(`Server is running on ${process.env.PORT} port`);

})