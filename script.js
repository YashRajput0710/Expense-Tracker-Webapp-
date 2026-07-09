let sheets = JSON.parse(localStorage.getItem("expenseSheets")) || {
    Main: []
};

let currentSheet = localStorage.getItem("currentSheet") || "Main";
let editIndex = -1;

/* ---------- Save Data ---------- */

function saveData() {
    localStorage.setItem("expenseSheets", JSON.stringify(sheets));
    localStorage.setItem("currentSheet", currentSheet);
}

/* ---------- Menu ---------- */

const menuBtn = document.getElementById("menuBtn");
const menuDropdown = document.getElementById("menuDropdown");

menuBtn.addEventListener("click", () => {
    menuDropdown.classList.toggle("show");
});

document.addEventListener("click", (e) => {
    if (!e.target.closest(".menu-wrapper")) {
        menuDropdown.classList.remove("show");
    }
});

/* ---------- Sheet Save ---------- */

document
.getElementById("saveSheetBtn")
.addEventListener("click", () => {

    const name =
    document
    .getElementById("sheetNameInput")
    .value
    .trim();

    if (!name) {
        alert("Enter Sheet Name");
        return;
    }

    if (!sheets[name]) {
        sheets[name] = [];
    }

    currentSheet = name;

    saveData();
    renderExpenses();

    document.getElementById("sheetNameInput").value = "";

    alert("Sheet Saved Successfully");
});

/* ---------- New Sheet ---------- */

function newSheet() {

    const name = prompt("Enter New Sheet Name");

    if (!name) return;

    if (sheets[name]) {
        alert("Sheet already exists");
        return;
    }

    sheets[name] = [];

    currentSheet = name;

    saveData();
    renderExpenses();
}

/* ---------- Add Expense ---------- */

document
.getElementById("addExpenseBtn")
.addEventListener("click", addExpense);

function addExpense() {

    const expenseName =
    document.getElementById("expenseName").value.trim();

    const amount =
    document.getElementById("expenseAmount").value;

    const date =
    document.getElementById("expenseDate").value;

    if (!expenseName || !amount) {
        alert("Expense Name and Amount required");
        return;
    }

    const expense = {
        name: expenseName,
        amount: Number(amount),
        date: date || "-"
    };

    if (editIndex === -1) {

        sheets[currentSheet].push(expense);

    } else {

        sheets[currentSheet][editIndex] = expense;
        editIndex = -1;

        document.getElementById("addExpenseBtn").innerHTML =
        '<i class="fa-solid fa-plus"></i> Add Expense';
    }

    saveData();
    renderExpenses();

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
    document.getElementById("expenseDate").value = "";
}

/* ---------- Render ---------- */

function renderExpenses() {

    document.getElementById("currentSheet").innerText =
    "Sheet : " + currentSheet;

    const table =
    document.getElementById("expenseTable");

    table.innerHTML = "";

    let total = 0;

    sheets[currentSheet].forEach((expense, index) => {

        total += expense.amount;

        table.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${expense.name}</td>
            <td>₹${expense.amount}</td>
            <td>${expense.date}</td>
            <td>

                <button
                class="edit-btn"
                onclick="editExpense(${index})">
                Edit
                </button>

                <button
                class="delete-btn"
                onclick="deleteExpense(${index})">
                Delete
                </button>

            </td>
        </tr>
        `;
    });

    document.getElementById("totalAmount").innerText =
    "₹" + total;

    document.getElementById("totalEntries").innerText =
    sheets[currentSheet].length;

    saveData();
}

/* ---------- Edit ---------- */

function editExpense(index) {

    const item = sheets[currentSheet][index];

    document.getElementById("expenseName").value =
    item.name;

    document.getElementById("expenseAmount").value =
    item.amount;

    document.getElementById("expenseDate").value =
    item.date === "-" ? "" : item.date;

    editIndex = index;

    document.getElementById("addExpenseBtn").innerHTML =
    '<i class="fa-solid fa-pen"></i> Update Expense';
}

/* ---------- Delete Expense ---------- */

function deleteExpense(index) {

    if (!confirm("Delete this expense?")) return;

    sheets[currentSheet].splice(index, 1);

    saveData();
    renderExpenses();
}

/* ---------- History ---------- */

function openHistory() {

    const modal =
    document.getElementById("historyModal");

    const list =
    document.getElementById("historyList");

    list.innerHTML = "";

    Object.keys(sheets).forEach(sheet => {

        const div =
        document.createElement("div");

        div.className = "history-item";

        div.innerHTML = `
            <span>${sheet}</span>
            <button onclick="loadSheet('${sheet}')">
                Open
            </button>
        `;

        list.appendChild(div);
    });

    modal.style.display = "flex";
}

function closeHistory() {
    document.getElementById("historyModal").style.display = "none";
}

function loadSheet(sheet) {

    currentSheet = sheet;

    saveData();
    renderExpenses();

    closeHistory();
}

/* ---------- Delete Sheet ---------- */

function openDeleteSheet() {

    const modal =
    document.getElementById("deleteModal");

    const list =
    document.getElementById("deleteSheetList");

    list.innerHTML = "";

    Object.keys(sheets).forEach(sheet => {

        if (sheet === "Main") return;

        const div =
        document.createElement("div");

        div.className = "history-item";

        div.innerHTML = `
            <span>${sheet}</span>

            <button
            style="background:#dc2626"
            onclick="deleteSheet('${sheet}')">
            Delete
            </button>
        `;

        list.appendChild(div);
    });

    modal.style.display = "flex";
}

function closeDeleteSheet() {
    document.getElementById("deleteModal").style.display = "none";
}

function deleteSheet(sheet) {

    const confirmDelete =
    confirm(`Delete "${sheet}" sheet?`);

    if (!confirmDelete) return;

    delete sheets[sheet];

    currentSheet = "Main";

    saveData();
    renderExpenses();

    openDeleteSheet();
}

/* ---------- Modal Close Outside ---------- */

window.addEventListener("click", (e) => {

    const historyModal =
    document.getElementById("historyModal");

    const deleteModal =
    document.getElementById("deleteModal");

    if (e.target === historyModal) {
        closeHistory();
    }

    if (e.target === deleteModal) {
        closeDeleteSheet();
    }
});

/* ---------- First Load ---------- */

if (!sheets[currentSheet]) {
    currentSheet = "Main";
}

renderExpenses();