<script src="js/protect.js"></script>

const token = localStorage.getItem("token");

async function loadOrders(){

const response = await fetch(

`${API_URL}/orders`,

{

headers:{

Authorization:"Bearer "+token

}

}

);

const orders = await response.json();

const container = document.getElementById("orders");

container.innerHTML="";

if(orders.length==0){

container.innerHTML=

"<h2>No Orders Yet</h2>";

return;

}

orders.forEach(order=>{

container.innerHTML += `

<div class="card">

<h2>

Order #${order.id}

</h2>

<p>

Status : ${order.status}

</p>

<p>

Total : ₹${order.total_price}

</p>

<p>

Date : ${order.created_at}

</p>

<button

onclick="viewOrder(${order.id})">

View Details

</button>

</div>

`;

});

}

loadOrders();

async function viewOrder(id){

const response = await fetch(

`${API_URL}/orders/${id}`,

{

headers:{

Authorization:"Bearer "+token

}

}

);

const order = await response.json();

let items="";

order.items.forEach(item=>{

items +=

`${item.product}

 x ${item.quantity}

 - ₹${item.price}\n`;

});

alert(

`Order #${order.id}

Status : ${order.status}

Total : ₹${order.total_price}

Products :

${items}`

);

}