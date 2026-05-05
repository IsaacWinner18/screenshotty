import "dotenv/config";
import express from "express";
import screenshot from "./controllers/screenshot/index.js";

const app = express();
app.use(express.json());

const PORT = Number(process.env.PORT) || 5000;

app.use(screenshot);

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

server.on("error", (error: NodeJS.ErrnoException) => {
  if (error.code === "EADDRINUSE") {
    console.error(
      `Port ${PORT} is already in use. Stop the other process or change PORT in .env.`,
    );
    process.exit(1);
  }

  throw error;
});
