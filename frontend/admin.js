
const API_URL = "https://royal-fitness-backend.onrender.com";

async function loadMembers() {

    const response = await fetch(`${API_URL}/members`);

    const members = await response.json();

    const tbody = document.querySelector("#memberTable tbody");

    tbody.innerHTML = "";

    members.forEach(member => {

        tbody.innerHTML += `
            <tr>
                <td>${member.id}</td>
                <td>${member.fullname}</td>
                <td>${member.email}</td>
                <td>${member.plan}</td>
                <td>${member.payment_status}</td>
                <td>
                    ${
                        member.payment_image
                        ? `<a href="${API_URL}/uploads/${member.payment_image}" target="_blank">View</a>`
                        : "No Screenshot"
                    }
                </td>
                <td>
                    <button onclick="approve(${member.id})">
                        Approve
                    </button>
                </td>
            </tr>
        `;

    });

}

async function approve(memberId) {

    const response = await fetch(
        `${API_URL}/approve-payment/${memberId}`,
        {
            method: "PUT"
        }
    );

    const result = await response.json();

    alert(result.message);

    loadMembers();

}

loadMembers();
