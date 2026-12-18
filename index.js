const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"});

  res.end(`
    <html>
    <head>
      <title>My Cloud Phone</title>
      <style>
        body {
          background: #101827;
          color: white;
          font-family: Arial;
          text-align: center;
          padding: 50px;
        }
        button {
          padding: 15px 30px;
          background: #2878ff;
          color: white;
          border: none;
          border-radius: 10px;
        }
      </style>
    </head>
    <body>
      <h1>My Cloud Phone</h1>
      <p>Welcome to your Cloud Phone</p>
      <button>Start Roblox</button>
    </body>
    </html>
  `);
});

server.listen(3000);

