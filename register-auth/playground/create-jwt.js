const jwt = require('jsonwebtoken')
const tokenData = {id: 1, email:'john@gmail.com'}
const token = jwt.sign(tokenData, 'dct123', {expiresIn: '2s'})
console.log('token', token);
