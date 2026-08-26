import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.get("/api/hello", (_req, res) => res.json({ message: "привет из того же package.json" }));

app.listen(port, () => console.log(`слушаю ${port}`));
