function placeOrder() {
    let name = document.getElementById("name").value;
    let mobile = document.getElementById("mobile").value;
    let address = document.getElementById("address").value;

    if (name == "" || mobile == "" || address == "") {
        alert("Enter all details");
        return;
    }

    let total = 0;
    let text = "Customer: " + name + "<br><br><hr>";

    if (burger.checked) {
        let s = burgerQty.value * 120;
        total += s;
        text += "Burger x " + burgerQty.value + " ___= ₹" + s + "<br>";
    }

    if (pizza.checked) {
        let s = pizzaQty.value * 250;
        total += s;
        text += "Pizza x " + pizzaQty.value + " ____= ₹" + s + "<br>";
    }

    if (sandwich.checked) {
        let s = sandwichQty.value * 90;
        total += s;
        text += "Sandwich x " + sandwichQty.value + " = ₹" + s + "<br>";
    }

    if (fries.checked) {
        let s = friesQty.value * 80;
        total += s;
        text += "Fries x " + friesQty.value + " ____= ₹" + s + "<br>";
    }

    if (juice.checked) {
        let s = juiceQty.value * 60;
        total += s;
        text += "Juice x " + juiceQty.value + " ____= ₹" + s + "<br>";
    }

    summary.innerHTML = text + "<hr>Grand Total = ₹" + total + "<br><br>Thank You for Ordering!";
}