function thankYou() {
    let name = document.getElementById("name").value;
    alert("Thank you, " + name + "! Your order has been received. We will reply soon.");
}

let hour = new Date().getHours();
let greeting = hour < 12 ? "Good morning" : hour < 16 ? "Good afternoon" : "Good evening";
document.getElementById("greet").textContent = greeting + ", Welcome to Vira Cakes!";