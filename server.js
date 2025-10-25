import express from 'express'
import { v2 as cloudinary } from 'cloudinary'
import multer from 'multer'
import { CloudinaryStorage } from 'multer-storage-cloudinary'
import dotenv from 'dotenv'

const port = 3000
const app = express()
app.use(express.json())
dotenv.config()

app.use(express.urlencoded( {extended: true } ))

    //config cloudinary cloud
cloudinary.config({
    cloud_name: process.env.DN_NAME,
    api_key: process.env.APY_KEY,
    api_secret: process.env.API_SECRET
})

//config

const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: 'uploads',
        format: async (req, file) => ('png', 'jpg', 'jpeg'),
        public_id: async (req, file) => file.fieldname+'-'+Date.now()
    }
})

const upload = multer({
    storage,
    limits: {fileSize: 5*1024*1024}
})

//route for upload
app.post('/uploads', upload.single('file'), (req, res) => {
    console.log(req.file)
    res.send("upload successfull")

})


app.listen(port, () => {
    console.log(`server running on endpoint http://localhost:${port}`)
})