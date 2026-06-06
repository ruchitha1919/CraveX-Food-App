import express from 'express'
import { addFood, listFood, removeFood } from '../controllers/foodController.js'
import multer from 'multer'

const foodRouter = express.Router();

// Image Storage Engine
// Use memoryStorage for serverless (Vercel has read-only filesystem)
// Falls back to diskStorage in local dev via UPLOAD_DIR env var
const isVercel = process.env.VERCEL === '1';

const storage = isVercel
  ? multer.memoryStorage()
  : multer.diskStorage({
      destination: "uploads",
      filename: (req, file, cb) => {
          return cb(null, `${Date.now()}${file.originalname}`)
      }
    })

const upload = multer({ storage: storage })
foodRouter.post('/add',upload.single('image'),addFood)
foodRouter.get('/list',listFood)
foodRouter.post('/remove', removeFood)

export default foodRouter;