const jwt = require('jsonwebtoken')
const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJqb2huQGdtYWlsLmNvbSIsImlhdCI6MTc1MzI1NzAyMCwiZXhwIjoxNzUzMjU3MDIyfQ.Pfv11BgsdLL1uXU6cZwadcg1Eb1Zh-__dZxmga2uIjs'

try{
    const tokenData = jwt.verify(token, 'dct123')
    console.log(tokenData);
}catch(err){
    console.log(err.message);   
}