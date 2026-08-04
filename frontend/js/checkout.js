const token = localStorage.getItem("token");

loadTotal();

async function loadTotal() {

    try {

        const response = await fetch(`${API_URL}/cart`, {
            headers: {
                Authorization: "Bearer " + token
            }
        });

        const data = await response.json();

        if (response.ok) {

            document.getElementById("totalAmount").innerHTML =
                "Total : ₹" + data.total;

        } else {

            alert(data.detail || "Unable to load cart.");

        }

    } catch (error) {

        alert("Unable to connect to server.");
        console.log(error);

    }

}

const form = document.getElementById("checkoutForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const city = document.getElementById("city").value.trim();
    const state = document.getElementById("state").value.trim();
    const pincode = document.getElementById("pincode").value.trim();

    if (
        fullname === "" ||
        phone === "" ||
        address === "" ||
        city === "" ||
        state === "" ||
        pincode === ""
    ) {

        alert("All fields are required.");
        return;

    }

    const button = form.querySelector("button");
    button.disabled = true;
    button.innerHTML = "Loading...";

    try {

        const shipping = {
            fullname,
            phone,
            address,
            city,
            state,
            pincode
        };

        localStorage.setItem(
            "shipping",
            JSON.stringify(shipping)
        );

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

            window.location.href =
                "order-confirmation.html";

        } else {

            alert(data.detail || "Checkout failed.");

        }

    } catch (error) {

        alert("Unable to connect to server.");
        console.log(error);

    } finally {

        button.disabled = false;
        button.innerHTML = "Place Order";

    }

});