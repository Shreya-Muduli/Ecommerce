<script src="js/protect.js"></script>

async function loadProducts(){

    try{

        const response = await fetch(`${API_URL}/products`);

        const products = await response.json();

        const container = document.getElementById("products");

        container.innerHTML = "";

        products.forEach(product=>{

            container.innerHTML += `

            <div class="card">

                <img

                    src="${product.image ||

                    'https://via.placeholder.com/250'}"

                    alt="${product.name}">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <p><strong>₹${product.price}</strong></p>

                <p>Stock: ${product.stock}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>

            `;

        });

    }

    catch(error){

        console.log(error);

    }

}

async function addToCart(productId){

    const token = localStorage.getItem("token");

    if(!token){

        alert("Please login first");

        window.location.href="login.html";

        return;
    }

    const response = await fetch(`${API_URL}/cart`,{

        method:"POST",

        headers:{
            "Content-Type":"application/json",
            "Authorization":"Bearer "+token
        },

        body:JSON.stringify({

            product_id:productId,

            quantity:1

        })

    });

    if(response.ok){

        alert("Added to Cart");

    }

    else{

        alert("Failed");

    }

}

loadProducts();