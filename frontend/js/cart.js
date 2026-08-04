<script src="js/protect.js"></script>

const token = localStorage.getItem("token");

async function loadCart(){

    const response = await fetch(`${API_URL}/cart`,{

        headers:{

            "Authorization":"Bearer "+token

        }

    });

    const data = await response.json();

    const cart = document.getElementById("cartItems");

    cart.innerHTML="";

    if(data.items.length==0){

        cart.innerHTML=

        "<h2>Your Cart is Empty</h2>";

        document.getElementById("total").innerHTML="";

        return;

        }

    data.items.forEach(item=>{

        cart.innerHTML += `

        <div class="card">

            <h3>${item.product}</h3>

            <p>Price : ₹${item.price}</p>

            <p>Quantity : ${item.quantity}</p>

            <p>Subtotal : ₹${item.subtotal}</p>

            <button onclick="increase(${item.id},${item.quantity})">
            +
            </button>

            <button onclick="decrease(${item.id},${item.quantity})">
            -
            </button>

            <button onclick="removeItem(${item.id})">
            Remove
            </button>

        </div>

        `;

    });

    document.getElementById("total").innerHTML =
    "Total : ₹"+data.total;

}

loadCart();

async function increase(id,qty){

await fetch(`${API_URL}/cart/${id}`,{

method:"PUT",

headers:{
"Content-Type":"application/json",
"Authorization":"Bearer "+token
},

body:JSON.stringify({

quantity:qty+1

})

});

loadCart();

}

async function decrease(id,qty){

if(qty==1){

removeItem(id);

return;

}

await fetch(`${API_URL}/cart/${id}`,{

method:"PUT",

headers:{
"Content-Type":"application/json",
"Authorization":"Bearer "+token
},

body:JSON.stringify({

quantity:qty-1

})

});

loadCart();

}

async function removeItem(id){

await fetch(`${API_URL}/cart/${id}`,{

method:"DELETE",

headers:{

"Authorization":"Bearer "+token

}

});

loadCart();

}

function checkout(){

window.location.href="checkout.html";

}