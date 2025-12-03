//------------------------------------------------------
// Utility functions
//------------------------------------------------------

// Load all users from localStorage
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

// Save users back to localStorage
function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

// Generate random account number
function generateAccountNumber() {
    return "ACCT-" + Math.floor(Math.random() * 9000000 + 1000000);
}

//------------------------------------------------------
// Navigation / Section Switching
//------------------------------------------------------

const landing = document.getElementById("landing");
const registerSection = document.getElementById("registerSection");
const loginSection = document.getElementById("loginSection");
const dashboard = document.getElementById("dashboard");

const showRegisterBtn = document.getElementById("showRegister");
const showLoginBtn = document.getElementById("showLogin");
const logoutBtn = document.getElementById("logoutBtn");

showRegisterBtn.onclick = () => {
    landing.classList.add("hidden");
    loginSection.classList.add("hidden");
    dashboard.classList.add("hidden");
    registerSection.classList.remove("hidden");
};

showLoginBtn.onclick = () => {
    landing.classList.add("hidden");
    registerSection.classList.add("hidden");
    dashboard.classList.add("hidden");
    loginSection.classList.remove("hidden");
};

logoutBtn.onclick = () => {
    localStorage.removeItem("loggedInUser");
    location.reload();
};

//------------------------------------------------------
// Register User
//------------------------------------------------------

document.getElementById("registerBtn").onclick = () => {
    let name = document.getElementById("regName").value.trim();
    let password = document.getElementById("regPassword").value.trim();
    let msg = document.getElementById("regMsg");

    if (!name || !password) {
        msg.textContent = "Please fill in all fields.";
        return;
    }

    let users = getUsers();

    // Check if user already exists
    if (users.some(u => u.name === name)) {
        msg.textContent = "User already exists!";
        return;
    }

    let newUser = {
        name,
        password,
        balance: 0,
        accountNumber: generateAccountNumber(),
        transactions: []
    };

    users.push(newUser);
    saveUsers(users);

    msg.textContent = "Registration successful! You may now log in.";
};

//------------------------------------------------------
// Login User
//------------------------------------------------------

document.getElementById("loginBtn").onclick = () => {
    let name = document.getElementById("loginName").value.trim();
    let password = document.getElementById("loginPassword").value.trim();
    let msg = document.getElementById("loginMsg");

    let users = getUsers();
    let user = users.find(u => u.name === name && u.password === password);

    if (!user) {
        msg.textContent = "Invalid credentials!";
        return;
    }

    // Save logged in user
    localStorage.setItem("loggedInUser", name);

    loadDashboard();
};

//------------------------------------------------------
// Load Dashboard
//------------------------------------------------------

function loadDashboard() {
    let users = getUsers();
    let username = localStorage.getItem("loggedInUser");

    if (!username) return;

    let user = users.find(u => u.name === username);

    landing.classList.add("hidden");
    registerSection.classList.add("hidden");
    loginSection.classList.add("hidden");
    dashboard.classList.remove("hidden");
    logoutBtn.classList.remove("hidden");

    document.getElementById("welcomeUser").textContent =
        "Welcome, " + user.name;

    document.getElementById("accountNumberDisplay").textContent =
        "Account #: " + user.accountNumber;

    document.getElementById("balanceDisplay").textContent =
        "$" + user.balance.toFixed(2);

    loadTransactions(user);
}

//------------------------------------------------------
// Deposit & Withdraw
//------------------------------------------------------

document.getElementById("depositBtn").onclick = () => {
    handleTransaction("Deposit");
};

document.getElementById("withdrawBtn").onclick = () => {
    handleTransaction("Withdraw");
};

function handleTransaction(type) {
    let amount = Number(document.getElementById("amountInput").value);
    let msg = document.getElementById("actionMsg");

    if (!amount || amount <= 0) {
        msg.textContent = "Enter a valid amount.";
        return;
    }

    let users = getUsers();
    let username = localStorage.getItem("loggedInUser");
    let user = users.find(u => u.name === username);

    if (type === "Withdraw" && amount > user.balance) {
        msg.textContent = "Insufficient funds!";
        return;
    }

    if (type === "Deposit") {
        user.balance += amount;
    } else {
        user.balance -= amount;
    }

    // Record transaction
    user.transactions.push({
        type,
        amount,
        date: new Date().toLocaleString()
    });

    saveUsers(users);
    loadDashboard();
}

//------------------------------------------------------
// Load Transaction Table
//------------------------------------------------------

function loadTransactions(user) {
    let table = document.getElementById("transactionTable");
    table.innerHTML = "";

    user.transactions.forEach(t => {
        let row = `<tr>
            <td>${t.type}</td>
            <td>$${t.amount.toFixed(2)}</td>
            <td>${t.date}</td>
        </tr>`;
        table.innerHTML += row;
    });
}

// Auto-load dashboard if user still logged in
loadDashboard();
