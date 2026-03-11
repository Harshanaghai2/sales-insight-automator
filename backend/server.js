require("dotenv").config()
const app = require("./app")
const cors = require("cors")

app.use(cors({
  origin: "*"
}))
const PORT = process.env.PORT || 5000

app.get("/", (req, res) => {
  res.send("Sales Insight Automator API running 🚀")
})
app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`)
})