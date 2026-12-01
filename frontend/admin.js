async function loadMembers() {

    const response = await fetch("http://127.0.0.1:8000/members");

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
                        ? `<a href="http://127.0.0.1:8000/uploads/${member.payment_image}" target="_blank">View</a>`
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
        `http://127.0.0.1:8000/approve-payment/${memberId}`,
        {
            method: "PUT"
        }
    );

    const result = await response.json();

    alert(result.message);

    loadMembers();

}

loadMembers();
