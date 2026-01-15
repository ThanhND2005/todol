import express from 'express'
import { authMe,getAqi,upAvatar,getWeather } from '~/controllers/userController'
import upload from '~/middlewares/cloudMiddleware'
const router = express.Router()

router.get('/fetchMe', authMe)
router.patch('/upAvatar',upload.single('avatar'),upAvatar);
router.get('/weather',getWeather);
router.get('/aqi',getAqi)
export default router
