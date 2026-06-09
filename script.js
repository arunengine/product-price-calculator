function calculateTotal() {

    let productName = document.getElementById("productName").value;
    let price = Number(document.getElementById("price").value);
    let quantity = Number(document.getElementById("quantity").value);

    let total = price * quantity;

    document.getElementById("result").innerText =
        "Product: " + productName + " | Total Amount: ₹" + total;

    if (total > 5000) {
        document.getElementById("discount").innerText =
            "Discount Eligible";
    } else {
        document.getElementById("discount").innerText = "";
    }
}