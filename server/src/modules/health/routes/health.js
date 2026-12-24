import { Router } from 'express'
import { checkApi, checkDatabase } from '../controllers/health.js'

const router = Router()
router.get('/', checkApi)
router.get('/db', checkDatabase)

export default router
