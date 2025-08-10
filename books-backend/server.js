import app from "./app.js";
import  sequelize  from "./config/db.js";
import "./models/index.js"; // ⬅ Import models & associations here

const PORT = process.env.PORT || 4000;

sequelize.sync()
  .then(() => {
    console.log("✅ Database synced");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ Database connection failed:", err);
  });
