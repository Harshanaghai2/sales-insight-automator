const express = require("express")
const cors = require("cors")
const helmet = require("helmet")
const swaggerUi = require("swagger-ui-express")
const swaggerSpec = require("./config/swagger")

const uploadRoutes = require("./routes/uploadRoutes")

const app = express()

app.use(cors())
app.use(express.json())
app.use(helmet())
app.get("/test", (req, res) => {
  console.log("Test route hit")
  res.send("API working")
})

app.use("/api/upload", uploadRoutes)

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))

module.exports = app