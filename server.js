const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

  const currentTime = new Date().toLocaleString();

  res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>CodeAlpha CI/CD App</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 0;
          min-height: 100vh;
          display: grid;
          place-items: center;
          background: #f5f7fb;
          color: #1f2937;
        }

        .card {
          background: #ffffff;
          padding: 2rem;
          border-radius: 10px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
          max-width: 600px;
          width: 90%;
          text-align: center;
        }

        h1 {
          margin-top: 0;
        }
      </style>
    </head>
    <body>
      <main class="card">
        <h1>Hello from CodeAlpha CI/CD Pipeline!</h1>
        <p>Current server time: ${currentTime}</p>
      </main>
    </body>
    </html>
  `);
});

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
