const Stripe = require("stripe");
const stripe = Stripe(
 process.env.STRIPE_SECRET_KEY
);
const express = require("express");

const router = express.Router();

router.post("/check-out", async (req, res) => {
  console.log(req.body.amount);
  stripe.charges
    .create({
      amount: req.body.amount,
      currency: "inr",
      source: "tok_mastercard",
    })
    .then((charge) => {
      res.send(charge);
    })
    .catch((err) => {
      console.log(err);
    });
});

router.post("/pay-with-card", async (req, res) => {
  const paymentIntent = await stripe.paymentIntents.create({
    amount: 1099,
    currency: "inr",

    payment_method_types: ["card"],
    statement_descriptor: "Custom descriptor",
  });
  console.log(paymentIntent);
});

module.exports = router;


