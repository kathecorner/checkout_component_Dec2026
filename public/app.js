/* global CheckoutWebComponents */
(async () => {
  // Insert your public key here
  const PUBLIC_KEY = "pk_sbox_kms5vhdb66lgxsgzlgv4dgy3ziy";
  //const baseURLPrefix = "";
  const currentParams = new URLSearchParams(window.location.search);
  const region = currentParams.get("region") || "NL";

  const response = await fetch("/payment-sessions", { method: "POST",body:JSON.stringify({ region }) }); // Order
  const paymentSession = await response.json();

  

  if (!response.ok) {
    console.error("Error creating payment session", paymentSession);
    return;
  }

  const checkout = await CheckoutWebComponents({
    publicKey: PUBLIC_KEY,
    environment: "sandbox",
    locale: "en-GB",
    paymentSession,
    //baseURLPrefix,
    onReady: () => {
      console.log("onReady");
    },
    onPaymentCompleted: (_component, paymentResponse) => {
      console.log("Create Payment with PaymentId: ", paymentResponse.id);
      window.location.href = `./success.html?cko-payment-id=${paymentResponse.id}`;
    },
    onChange: (component) => {
      console.log(
        `onChange() -> isValid: "${component.isValid()}" for "${
          component.type
        }"`,
      );
      console.info(region);
    },
    onError: (component, error) => {
      console.log("onError", error, "Component", component.type);
      console.error("Code:", error.code);
      console.error("Message:", error.message);
      console.error("Details:", error.details); 
    },
  });

  const flowComponent = checkout.create("flow");

  flowComponent.mount(document.getElementById("flow-container"));
})();

function triggerToast(id) {
  var element = document.getElementById(id);
  element.classList.add("show");

  setTimeout(function () {
    element.classList.remove("show");
  }, 5000);
}

const urlParams = new URLSearchParams(window.location.search);
const paymentStatus = urlParams.get("status");
const paymentId = urlParams.get("cko-payment-id");



if (paymentStatus === "succeeded") {
  //triggerToast("successToast");
  window.location.href = "./success.html";
}

if (paymentStatus === "failed") {
  //triggerToast("failedToast");
  window.location.href = "./failure.html";
}

if (paymentId) {
  console.log("Create Payment with PaymentId: ", paymentId);
}
