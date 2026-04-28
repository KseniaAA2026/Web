const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="uk">
    <head>
      <meta charset="UTF-8">
      <title>Express.js Service</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          padding: 40px;
          background: #f6f8fa;
        }
        .card {
          max-width: 700px;
          padding: 30px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }
        h1 {
          color: #198754;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>Node.js сервіс: Express.js</h1>
        <p>Express.js успішно запущено в Docker-контейнері.</p>
        <p>Це частина лабораторної роботи backend-labs-1.</p>
      </div>
    </body>
    </html>
  `);
});

app.get("/health", (req, res) => {
  res.json({
    service: "node",
    framework: "Express.js",
    status: "ok"
  });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Express.js service is running on port ${port}`);
});
