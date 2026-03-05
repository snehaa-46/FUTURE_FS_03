const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3000;
const base = path.join(__dirname, 'public');

http.createServer((req,res)=>{
let file = req.url=='/'?'index.html':req.url;
let filePath = path.join(base,file);

fs.readFile(filePath,(err,data)=>{
if(err){
res.writeHead(404);
res.end("Not found");
}else{
res.writeHead(200);
res.end(data);
}
});
}).listen(port,()=>console.log("Server running at http://localhost:3000"));