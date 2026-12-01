// ----------------------------
// Read selected plan from URL
// ----------------------------

const urlParams = new URLSearchParams(window.location.search);
const selectedPlan = urlParams.get("plan");

document.getElementById("plan").value = selectedPlan || "";

// ----------------------------
// Form Submit
// ----------------------------


const form = document.getElementById("joinForm");

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    const fullname = document.getElementById("fullname").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const age = document.getElementById("age").value;
    const plan = document.getElementById("plan").value;

    const gender = document.querySelector('input[name="gender"]:checked');

    const memberData = {
        fullname: fullname,
        email: email,
        phone: phone,
        age: Number(age),
        gender: gender ? gender.value : "",
        plan: plan
    };

    try {

        const response = await fetch("https://royal-fitness-backend.onrender.com/member", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(memberData)

        });

        const result = await response.json();

        alert(result.message);

        // Next phase: Payment
        window.location.href = `payment.html?member_id=${result.member_id}&plan=${plan}`;

        console.log(result);

    }

    catch (error) {

        console.log(error);

        alert("Unable to connect to backend");

    }

});
