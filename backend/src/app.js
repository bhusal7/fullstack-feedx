const express = require("express")
const multer = require("multer")
const uploadFile = require("./services/storage.service")
const postModel = require("./models/post.model")
const cors = require("cors")


const app = express()
app.use(cors())


const upload = multer({ storage: multer.memoryStorage() })

app.use(express.json())

app.post("/create_post", upload.single("image"), async (req, res) => {
    // app.post("/create-post", upload.array("image", 5), async (req, res) => {

    const result = await uploadFile(req.file.buffer)

    const post = await postModel.create({
        image: result.url,
        caption: req.body.caption
    })

    return res.status(201).json({
        message: "Post create successfully",
        post
    })


})

app.get("/posts", async (req, res) => {
    const posts = await postModel.find()

    return res.status(200).json({
        message: "Posts fetched successfully",
        posts
    })
})



module.exports = app