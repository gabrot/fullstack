const express = require('express')
const notesRouter = require('./controllers/notes')
const usersRouter = require('./controllers/users')
const loginRouter = require('./controllers/login')
const blogsRouter = require('./controllers/blogs')
const readingListRouter = require('./controllers/readingList')

const app = express()
app.use(express.json())

app.use('/api/notes', notesRouter)
app.use('/api/users', usersRouter)
app.use('/api/login', loginRouter)
app.use('/api/blogs', blogsRouter)
app.use('/api/reading-list', readingListRouter)
app.use('/api/sessions', require('./controllers/sessions'))
// ensure associations are defined
require('./models/blog').defineAssociations()

module.exports = app
