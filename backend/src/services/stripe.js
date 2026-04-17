const Stripe = require("stripe")
const stripe = new Stripe(process.env.STRIPE_SECRET)

async function createPaymentIntent(amount = 9700) {
  return await stripe.paymentIntents.create({
    amount,
    currency: "eur"
  })
}

module.exports = {
  createPaymentIntent,
  stripe
}