import express from "express"

const app = express();
const PORT= process.env.PORT ?? 8080
// simple GET route
app.get("/", (req, res) => {
  res.send("Hello from Express GET route 🚀");
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
