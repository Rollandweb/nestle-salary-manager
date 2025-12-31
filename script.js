//these are my all my variables, if it ain't here, it doesn't fucking exist in this code
const TAX_RATE = 0.10;
const taxToggle = document.getElementById("tax-toggle");
const salaryEl = document.getElementById("salary");
const addBtn = document.getElementById("add-spend");
const spendList = document.getElementById("spend-list");
const calcBtn = document.getElementById("calc");
const resetBtn = document.getElementById("reset");

const totalSpendEl = document.getElementById("total-spend");
const remainingEl = document.getElementById("remaining");
const taxAmountEl = document.getElementById("tax-amount");

let spendItems = [];
let taxOn = false;
let chart = null;

const ctx = document.getElementById("breakdownChart").getContext("2d");



taxToggle.addEventListener("click", () => {
    taxOn = !taxOn;
    taxToggle.classList.toggle("on");
});



addBtn.addEventListener("click", () => {
    createSpendRow("Item", 0);
});


function createSpendRow(name, amount) {
    const row = document.createElement("div");
    row.className = "spend-item";

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.value = name;
    nameInput.className = "name";


    const amountInput = document.createElement("input");
    amountInput.type = "number";
    amountInput.min = "0";
    amountInput.step = "0.01";
    amountInput.value = amount;
    amountInput.className = "money"; 

    const removeBtn = document.createElement("button");
    removeBtn.className = "icon-btn";
    removeBtn.setAttribute("onclick", "removeRow(this)");
    removeBtn.textContent = "✖";

    row.appendChild(nameInput);
    row.appendChild(amountInput);
    row.appendChild(removeBtn);

    spendList.appendChild(row);
}



function removeRow(btn) {
    btn.closest(".spend-item").remove();
}




let saved_money = JSON.parse(localStorage.getItem("money")) || [];

saved_money.forEach((each_money) => {
    createSpendRow("Item", each_money);
});


let saved_salary = JSON.parse(localStorage.getItem("salary")) || [];
salaryEl.value = saved_salary;





calcBtn.addEventListener("click", calculate);

function calculate() {
    let salary = parseFloat(salaryEl.value) || 0;

    let totalSpend = 0;
    spendItems = [];

    let rows = document.querySelectorAll(".spend-item");

    rows.forEach(row => {
        const name = row.children[0].value;
        const amount = parseFloat(row.children[1].value) || 0;

        spendItems.push({ name, amount });
        totalSpend += amount;
    });

    let taxAmt = taxOn ? salary * TAX_RATE : 0;
    let remaining = salary - taxAmt - totalSpend;

    updateSummary(taxAmt, totalSpend, remaining);
    drawChart(taxAmt, totalSpend, remaining);



   
    let the_money = document.getElementsByClassName("money");

    let money_array = Array.from(the_money).map(input => {
        return parseFloat(input.value) || 0;
    });

    localStorage.setItem("money", JSON.stringify(money_array));



    let the_salary = document.getElementById("salary");
    localStorage.setItem("salary", JSON.stringify(the_salary.value));

}



function updateSummary(tax, spend, left) {
    taxAmountEl.textContent = format(tax);
    totalSpendEl.textContent = format(spend);
    remainingEl.textContent = format(left);
}

function format(num) {
    return "₦" + Number(num).toLocaleString(undefined, {
        minimumFractionDigits: 2
    });
}



function drawChart(tax, spend, remaining) {
    const labels = [];
    const values = [];

    if (taxOn) {
        labels.push("Tax");
        values.push(tax);
    }

    spendItems.forEach(s => {
        if (s.amount > 0) {
            labels.push(s.name);
            values.push(s.amount);
        }
    });

    labels.push("Savings");
    values.push(Math.max(0, remaining));

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels,
            datasets: [{
                data: values,
                backgroundColor: generatePalette(values.length),
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            cutout: "55%"
        }
    });
}




function generatePalette(n) {
    const colors = [
        "rgba(52, 120, 246, 0.92)",   // Apple Blue
        "rgba(48, 209, 88, 0.92)",    // Apple Green
        "rgba(255, 159, 10, 0.92)",   // Apple Orange
        "rgba(255, 69, 58, 0.92)",    // Apple Red
        "rgba(191, 90, 242, 0.92)",   // Apple Purple
        "rgba(255, 214, 10, 0.92)",   // Apple Yellow
        "rgba(142, 142, 147, 0.92)",  // Apple Gray
        "rgba(16, 42, 92, 0.92)",   // Apple Blue
        "rgba(16, 68, 29, 0.92)",    // Apple Green
        "rgba(102, 63, 3, 0.92)",   // Apple Orange
        "rgba(119, 34, 30, 0.92)",    
        "rgba(87, 40, 110, 0.92)",   
        "rgba(95, 80, 5, 0.92)",   
        "rgba(42, 42, 43, 0.92)",  
    ];

    return colors.slice(0, n);
}

