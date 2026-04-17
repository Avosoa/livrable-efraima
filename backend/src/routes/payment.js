const router = require("express").Router()
const Stripe = require("stripe")
const stripe = new Stripe(process.env.STRIPE_SECRET)

router.post("/create-intent", async (req,res)=>{
  const payment = await stripe.paymentIntents.create({
    amount: 9700,
    currency: "eur"
  })

  res.json({ clientSecret: payment.client_secret })
})

module.exports = router