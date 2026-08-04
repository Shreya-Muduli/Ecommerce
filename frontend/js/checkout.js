const token = localStorage.getItem("token");

loadTotal();

async function loadTotal(){

const response = await fetch(`${API_URL}/cart`,{

headers:{

Authorization:"Bearer "+token

}

});

const data = await response.json();

document.getElementById("totalAmount").innerHTML =
"Total : ₹"+data.total;

}


const form = document.getElementById("checkoutForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    // Save shipping information FIRST
    const shipping = {

        fullname: document.getElementById("fullname").value,

        phone: document.getElementById("phone").value,

        address: document.getElementById("address").value,

        city: document.getElementById("city").value,

        state: document.getElementById("state").value,

        pincode: document.getElementById("pincode").value

    };

    localStorage.setItem(
        "shipping",
        JSON.stringify(shipping)
    );

    // THEN call the backend
    const response = await fetch(
        `${API_URL}/orders/checkout`,
        {
            method: "POST",
            headers: {
                Authorization: "Bearer " + token
            }
        }
    );

    const data = await response.json();

    if (response.ok) {

        localStorage.setItem(
            "order_id",
            data.order_id
        );

        window.location.href = "order-confirmation.html";

    } else {

        alert(data.detail);

    }

});