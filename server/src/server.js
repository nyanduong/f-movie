import app from './app.js'

app.listen(4000, '127.0.0.1', () => {
  console.log('Fmovie API running at http://127.0.0.1:4000/api/health')
})
