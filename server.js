const express = require("express");
const fetch = require("node-fetch");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static("public", { index: "cart.html" }));
app.use(express.json());

// Insert your secret key here
const SECRET_KEY = process.env.SECRETKEY || "sk_sbox_txpyg4zdo4pvb42jiag4dp4qcye";

app.post("/payment-sessions", async (req, res) => {
  // Take region and currency from front, either NL or HK
  const isHK = req.body.region === "HK";
  const currency = isHK ? "HKD" : "EUR";
  const amount = isHK ? 80000 : 10000;
  const country = isHK ? "HK" : "NL";

  const request = await fetch(
    `https://api.sandbox.checkout.com/payment-sessions`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount,
        currency,
        reference: "ORD-123A",
        description: "Payment for iPhone cases",
        billing_descriptor: {
          name: "Jia Tsang",
          city: isHK ? "Hong Kong" : "Amsterdam",
        },
        customer: {
          email: "sandiego033006@hotmail.com",
          name: "Jia Tsang",
        },
        shipping: {
          address: {
            address_line1: "123 High St.",
            address_line2: "Flat 456",
            city: isHK ? "Hong Kong" : "Amsterdam",
            zip: isHK ? "999077" : "1012 JS",
            country,
          },
          phone: {
            number: "1234567890",
            country_code: isHK ? "+852" : "+31",
          },
        },
        billing: {
          address: {
            address_line1: "123 High St.",
            address_line2: "Flat 456",
            city: isHK ? "Hong Kong" : "Amsterdam",
            zip: isHK ? "999077" : "1012 JS",
            country,
          },
          phone: {
            number: "1234567890",
            country_code: isHK ? "+852" : "+31",
          },
        },
        risk: {
          enabled: true, //3DS enable/disable
        },
        success_url: "https://chocomponent-fe2adcb3e02f.herokuapp.com/success.html",
        failure_url: "https://chocomponent-fe2adcb3e02f.herokuapp.com/failure.html",
        metadata: {},
        items: [
          {
            name: "iPhone 16 Pro Metal Gray Case",
            quantity: 1,
            unit_price: isHK ? 20000 : 2500,
          },
          {
            name: "iPhone 16 Clear MagSafe Case",
            quantity: 1,
            unit_price: isHK ? 25000 : 3000,
          },
          {
            name: "iPhone 16 Pro Saddle Zebra Case",
            quantity: 1,
            unit_price: isHK ? 35000 : 4500,
          },
        ],
      }),
    }
  );

  const parsedPayload = await request.json();
  res.status(request.status).send(parsedPayload);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
