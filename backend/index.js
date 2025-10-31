import dotenv from "dotenv";
import connect  from './src/db/connect.js';
import app from "./src/app.js"

dotenv.config();
const PORT = process.env.PORT || 5000;

connect()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.log("❌ DB connection failed", err);
    })