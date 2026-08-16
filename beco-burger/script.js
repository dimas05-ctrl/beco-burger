const menuData = [

    {
        id: 1,
        name: "Cheese Burger",
        price: 25000,
        category: "makanan",
        image: "assets/cheese-burger.jpg"
    },

    {
        id: 2,
        name: "Beef Burger",
        price: 30000,
        category: "makanan",
        image: "assets/beef-burger.jpg"
    },

    {
        id: 3,
        name: "Chicken Burger",
        price: 28000,
        category: "makanan",
        image: "assets/chicken-burger.jpg"
    },

    {
        id: 4,
        name: "French Fries",
        price: 18000,
        category: "makanan",
        image: "assets/fries.jpg"
    },

    {
        id: 5,
        name: "Hot Dog",
        price: 22000,
        category: "makanan",
        image: "assets/hotdog.jpg"
    },

    {
        id: 6,
        name: "Coca Cola",
        price: 10000,
        category: "minuman",
        image: "assets/cola.jpg"
    },

    {
        id: 7,
        name: "Milkshake",
        price: 15000,
        category: "minuman",
        image: "assets/milkshake.jpg"
    },

    {
        id: 8,
        name: "Lemon Tea",
        price: 12000,
        category: "minuman",
        image: "assets/lemontea.jpg"
    },

    {
        id: 9,
        name: "Mineral Water",
        price: 8000,
        category: "minuman",
        image: "assets/water.jpg"
    },

    {
        id: 10,
        name: "Ice Coffee",
        price: 17000,
        category: "minuman",
        image: "assets/coffee.jpg"
    }

];

let cart = [];


function displayMenu(data) {

    const menuContainer =
        document.getElementById("menuContainer");

    menuContainer.innerHTML = "";

    data.forEach(item => {

        menuContainer.innerHTML += `
        
            <div class="menu-card">

                <img src="${item.image}" alt="${item.name}">

                <h3>${item.name}</h3>

                <p>Rp ${item.price.toLocaleString()}</p>

                <button onclick="addToCart(${item.id})">

                    Tambah ke Keranjang

                </button>

            </div>
        
        `;
    });
}

displayMenu(menuData);


function filterMenu(category) {

    if(category === "all") {

        displayMenu(menuData);

    } else {

        const filteredMenu =
            menuData.filter(item =>
                item.category === category
            );

        displayMenu(filteredMenu);
    }
}


function addToCart(id) {

    const selectedItem =
        menuData.find(item => item.id === id);

    const existingItem =
        cart.find(item => item.id === id);

    if(existingItem) {

        existingItem.qty += 1;

    } else {

        cart.push({
            ...selectedItem,
            qty: 1
        });
    }

    updateCart();
}


function updateCart() {

    const cartBody =
        document.getElementById("cartBody");

    cartBody.innerHTML = "";

    if(cart.length === 0) {

        cartBody.innerHTML = `
        
            <tr>
                <td colspan="5">
                    Keranjang masih kosong
                </td>
            </tr>
        
        `;

        updateSummary(0);

        return;
    }

    let subtotal = 0;

    cart.forEach(item => {

        const total =
            item.price * item.qty;

        subtotal += total;

        cartBody.innerHTML += `
        
            <tr>

                <td>${item.name}</td>

                <td>
                    Rp ${item.price.toLocaleString()}
                </td>

                <td>${item.qty}</td>

                <td>
                    Rp ${total.toLocaleString()}
                </td>

                <td>

                    <button onclick="increaseQty(${item.id})">
                        +
                    </button>

                    <button onclick="decreaseQty(${item.id})">
                        -
                    </button>

                    <button onclick="removeItem(${item.id})">
                        Hapus
                    </button>

                </td>

            </tr>
        
        `;
    });

    updateSummary(subtotal);
}


function updateSummary(subtotal) {

    const serviceType =
        document.getElementById("serviceType").value;

    let serviceFee = 5000;
    let deliveryFee = 0;

    if(serviceType === "delivery") {

        deliveryFee = 10000;
    }

    const finalTotal =
        subtotal + serviceFee + deliveryFee;

    document.getElementById("subtotal").innerText =
        `Subtotal: Rp ${subtotal.toLocaleString()}`;

    document.getElementById("serviceFee").innerText =
        `Biaya Layanan: Rp ${serviceFee.toLocaleString()}`;

    document.getElementById("deliveryFee").innerText =
        `Ongkir: Rp ${deliveryFee.toLocaleString()}`;

    document.getElementById("finalTotal").innerText =
        `Total: Rp ${finalTotal.toLocaleString()}`;
}


function increaseQty(id) {

    const item =
        cart.find(item => item.id === id);

    item.qty += 1;

    updateCart();
}


function decreaseQty(id) {

    const item =
        cart.find(item => item.id === id);

    if(item.qty > 1) {

        item.qty -= 1;

    } else {

        removeItem(id);
    }

    updateCart();
}


function removeItem(id) {

    cart =
        cart.filter(item => item.id !== id);

    updateCart();
}


document
    .getElementById("serviceType")
    .addEventListener("change", () => {

        let subtotal = 0;

        cart.forEach(item => {

            subtotal +=
                item.price * item.qty;
        });

        updateSummary(subtotal);
    });


function scrollToMenu() {

    document
        .getElementById("menu")
        .scrollIntoView({
            behavior: "smooth"
        });
}


document
    .getElementById("checkoutForm")
    .addEventListener("submit", function(e) {

        e.preventDefault();

        if(cart.length === 0) {

            alert("Keranjang masih kosong!");

            return;
        }

        const name =
            document.getElementById("name").value.trim();

        const phone =
            document.getElementById("phone").value.trim();

        const serviceType =
            document.getElementById("serviceType").value;

        const payment =
            document.getElementById("payment").value;

        const address =
            document.getElementById("address").value.trim();

        const notes =
            document.getElementById("notes").value.trim();

        if(name === "" || phone === "") {

            alert("Nama dan telepon wajib diisi!");

            return;
        }

        if(serviceType === "delivery" && address === "") {

            alert("Alamat wajib diisi untuk delivery!");

            return;
        }

        const totalText =
            document.getElementById("finalTotal").innerText;


        document.getElementById("receipt").innerHTML = `
        
            <h2>Pesanan Berhasil</h2>

            <hr>

            <p><strong>Nama:</strong> ${name}</p>

            <p><strong>Telepon:</strong> ${phone}</p>

            <p><strong>Layanan:</strong> ${serviceType}</p>

            <p><strong>Pembayaran:</strong> ${payment}</p>

            <p><strong>Alamat:</strong> ${address || "-"}</p>

            <p><strong>Catatan:</strong> ${notes || "-"}</p>

            <h3>${totalText}</h3>

            <p>
                Terima kasih telah memesan
                di Beco Burger.
            </p>
        
        `;

        alert("Checkout berhasil!");

        cart = [];

        updateCart();

        document
            .getElementById("checkoutForm")
            .reset();
    });