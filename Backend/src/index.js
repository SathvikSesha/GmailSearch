import "dotenv/config";
import app from "./app.js";

const server = () => {
  try {
    app.listen(process.env.PORT, () => {
      console.log(`Backend is running on port ${process.env.PORT}`);
    });
  } catch (error) {
    console.log(`Error`, error);
    process.exit(1);
  }
};

server();
