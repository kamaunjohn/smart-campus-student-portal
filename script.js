let balance = 45000;

let units = [];
let transactions = [];
let appointments = [];

let clearance = [
    "Finance Department",
    "Library",
    "Department Office",
    "Hostel Department",
    "Student Affairs"
];

// Navigation
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");
}

// Update financial information
function updateBalance() {
    document.getElementById("feeBalance").textContent =
        "KES " + balance.toLocaleString();

    document.getElementById("dashboardBalance").textContent =
        "KES " + balance.toLocaleString();

    document.getElementById("financialBalance").textContent =
        "KES " + balance.toLocaleString();
}

updateBalance();

// Unit registration
document.getElementById("unitForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let code = document.getElementById("unitCode").value;
    let name = document.getElementById("unitName").value;

    if (units.some(unit => unit.code.toLowerCase() === code.toLowerCase())) {
        alert("This unit is already registered.");
        return;
    }

    units.push({code, name});

    displayUnits();
    this.reset();
});

function displayUnits() {
    let list = document.getElementById("unitList");
    list.innerHTML = "";

    units.forEach(unit => {
        let item = document.createElement("li");
        item.textContent = unit.code + " - " + unit.name;
        list.appendChild(item);
    });

    document.getElementById("unitCount").textContent = units.length;
}

// Demo fee payment
document.getElementById("paymentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let amount = Number(document.getElementById("paymentAmount").value);

    if (amount <= 0 || amount > balance) {
        alert("Enter a valid amount not exceeding the balance.");
        return;
    }

    balance -= amount;

    transactions.push({
        amount: amount,
        date: new Date().toLocaleDateString(),
        type: "Demo payment"
    });

    updateBalance();
    displayTransactions();

    document.getElementById("paymentMessage").textContent =
        "Demo payment recorded. No real money was transferred.";

    this.reset();
});

// Clearance
function displayClearance() {
    let list = document.getElementById("clearanceList");
    list.innerHTML = "";

    clearance.forEach((department, index) => {
        let label = document.createElement("label");
        let checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.style.display = "inline";
        checkbox.style.width = "auto";

        label.appendChild(checkbox);
        label.append(" " + department);

        list.appendChild(label);
        list.appendChild(document.createElement("br"));
    });
}

displayClearance();

// Lecturer evaluation
document.getElementById("evaluationForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let lecturer = document.getElementById("lecturer").value;
    let course = document.getElementById("course").value;
    let rating = document.getElementById("rating").value;

    document.getElementById("evaluationMessage").textContent =
        "Thank you! Evaluation for " + lecturer +
        " (" + course + ") recorded. Rating: " + rating + "/5.";

    this.reset();
});

// Hospital appointment
document.getElementById("appointmentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("patientName").value;
    let date = document.getElementById("appointmentDate").value;
    let type = document.getElementById("appointmentType").value;

    if (date < new Date().toLocaleDateString("en-CA")) {
        alert("Choose a future date.");
        return;
    }

    appointments.push({name, date, type});

    displayAppointments();
    this.reset();

    alert("Appointment request submitted in this demo.");
});

function displayAppointments() {
    let list = document.getElementById("appointmentList");
    list.innerHTML = "";

    appointments.forEach(appointment => {
        let item = document.createElement("li");

        item.textContent =
            appointment.name + " | " +
            appointment.date + " | " +
            appointment.type + " | Pending";

        list.appendChild(item);
    });
}

// Financial statement
function displayTransactions() {
    let list = document.getElementById("transactionList");
    list.innerHTML = "";

    transactions.forEach(transaction => {
        let item = document.createElement("li");

        item.textContent =
            transaction.type + " | KES " +
            transaction.amount.toLocaleString() +
            " | " + transaction.date;

        list.appendChild(item);
    });
}