const express = require('express')
const cors = require("cors")
const app = express()
app.use(express.json())
app.use(cors())
// read the contents of .env file and add it to the process.env 
require('dotenv').config()
const port = process.env.PORT || 3090;
const authenticateUser = require('./app/middlewares/authenticateUser')
const authorizeUser = require('./app/middlewares/authorizeUser')
const configurDB = require('./config/db')
configurDB()

const userCltr = require('./app/controllers/user-controller');
const categariesCltr = require('./app/controllers/categary-controller')
const expenseCltr = require('./app/controllers/expense-controller')
// public route 
app.post('/users/register', userCltr.register)
app.post('/users/login', userCltr.login)
// first protected route
app.delete('/users/:id',authenticateUser,authorizeUser(['admin','moderator']),userCltr.remove)
app.get('/users', authenticateUser, authorizeUser(['admin', 'moderator']), userCltr.list)
app.get('/users/account', authenticateUser, userCltr.account)

// also protected route
app.post('/api/categories', authenticateUser, categariesCltr.create);
app.get('/api/categories', authenticateUser, categariesCltr.list);
app.put('/api/categories/:id', authenticateUser, categariesCltr.update);
app.delete('/api/categories/:id', authenticateUser, categariesCltr.remove);
app.get('/api/categories/:id', authenticateUser, categariesCltr.show);

app.post('/api/expenses', authenticateUser, expenseCltr.create)
app.get('/api/expenses', authenticateUser, authorizeUser(['admin', 'user']), expenseCltr.list)
app.put('/api/expenses/:id', authenticateUser, expenseCltr.update)
app.delete('/api/expenses/:id', authenticateUser, expenseCltr.remove)
app.get('/api/expenses/:id', authenticateUser, expenseCltr.show)

app.listen(port, () => {
    console.log('user auth server running on port', port);
})