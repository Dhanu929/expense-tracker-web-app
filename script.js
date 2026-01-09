let total = 0;

function addExpense() {
    const title = document.getElementById("title").value;
    const amount = document.getElementById("amount").value;

    if (title === "" || amount === "") {
        alert("Please enter expense details");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML = `${title} - ₹${amount} 
        <span class="delete" onclick="deleteExpense(this, ${amount})">X</span>`;

    document.getElementById("expenseList").appendChild(li);

    total += parseInt(amount);
    document.getElementById("total").innerText = total;

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
}

function deleteExpense(element, amount) {
    element.parentElement.remove();
    total -= amount;
    document.getElementById("total").innerText = total;
}
