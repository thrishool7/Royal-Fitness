// Read URL parameters
const params = new URLSearchParams(window.location.search);

const memberId = params.get("member_id");
const plan = params.get("plan");

// Plan prices
const prices = {
    Basic: 999,
    Pro: 1999,
    Premium: 2999
};


// Show plan and amount
document.getElementById("planName").innerHTML = "Selected Plan: " + plan;
document.getElementById("amount").innerHTML = "Amount: ₹" + prices[plan];

// Upload payment screenshot
document.getElementById("submitPayment").addEventListener("click", async function () {

    const file = document.getElementById("paymentImage").files[0];

    if (!file) {
        alert("Please select a payment screenshot.");
        return;
    }

    const formData = new FormData();

    formData.append("member_id", memberId);
    formData.append("payment_image", file);

    try {

        const response = await fetch("https://royal-fitness-backend.onrender.com/upload-payment", {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        alert(result.message);

    } catch (error) {

        console.error(error);

        alert("Failed to upload payment screenshot.");

    }

});
