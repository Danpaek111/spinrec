const http = require('http');
const fs   = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8000;

http.createServer(function(req, res) {
  var file = path.join(__dirname, 'index.html');
  fs.readFile(file, function(err, data) {
    if (err) { res.writeHead(500); res.end('Server error'); return; }
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    });
    res.end(data);
  });
}).listen(PORT, function() {
  console.log('SpinRec running on port ' + PORT);
});
