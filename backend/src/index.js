const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/auth", require("./routes/auth"))
app.use("/api/payment", require("./routes/payment"))
app.use("/api/pdf", require("./routes/pdf"))

app.listen(3000, () => console.log("Server running"))