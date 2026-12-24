import express from 'express'
import healthRouter from './modules/health/index.js'

const app = express()
app.disable('x-powered-by')
app.use('/api/health', healthRouter)

export default app
