const http = require('http')
http.createServer((req, res) => {
  res.end('Hello from Hyzen!')
}).listen(3000)
