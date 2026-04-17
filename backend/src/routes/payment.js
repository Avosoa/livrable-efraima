const router = require("express").Router()
const { createPaymentIntent, stripe } = require("../services/stripe")

// CREATE PAYMENT INTENT
router.post("/create-intent", async (req, res) => {
  try {
    const intent = await createPaymentIntent(9700)

    res.json({
      clientSecret: intent.client_secret
    })
  } catch (err) {
    res.status(500).json({ message: "Erreur paiement" })
  }
})

// WEBHOOK STRIPE
router.post("/webhook", express.raw({ type: "application/json" }), (req, res) => {
  const sig = req.headers["stripe-signature"]

  let event

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    )
  } catch (err) {
    return res.status(400).send(`Webhook Error`)
  }

  if (event.type === "payment_intent.succeeded") {
    const paymentIntent = event.data.object

    console.log("Paiement réussi:", paymentIntent.id)

    // update DB: paid = true
  }

  res.json({ received: true })
})

module.exports = router