const router = require("express").Router()
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

router.post("/register", async (req,res)=>{
  const hash = await bcrypt.hash(req.body.password,12)
  res.json({ email:req.body.email, password:hash })
})

router.post("/login", (req,res)=>{
  const token = jwt.sign({ id:1 }, process.env.JWT_SECRET, { expiresIn:"24h" })
  res.json({ token })
})

module.exports = router