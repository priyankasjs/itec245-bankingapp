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

// function validate(){

// 	clearErrors();

//   //declare variables in js with the keyword let

// 	let valid = true;

//   //validating username

//   let user_element = document.getElementById('user_name');
//   //retrieves the input object with id user_name

//   let user_regex = /^[a-zA-Z0-9_-]{4,30}$/;

//   if (!user_regex.test(user_element.value)){
//     user_element.value = "";
//     user_element.focus();
//     user_element.style.backgroundColor = "#890620";

//     // write a message directly onto the web page using the innerHTML property

// 		var user_err = document.getElementById('userErr');

//     user_err.innerHTML = "Username must only contain no less than 4 characters, letters, numbers, _, and -.";

//     valid = false;
//   }

//   //validating email
//   let email_element = document.getElementById('email');
//   //retrieves the input object with id email

//   let email_regex = /^[a-zA-Z0-9.]{2,30}@[a-zA-Z0-9.]{2,20}.[a-zA-Z]{2,4}$/;

//   if (!email_regex.test(email_element.value)){
//     email_element.value = "";
//     email_element.focus();
//     email_element.style.backgroundColor = "#890620";

//     // write a message directly onto the web page using the innerHTML property

// 		var email_err = document.getElementById('emailErr');

//     email_err.innerHTML = "Invalid email address entered.";

//     valid = false;
//   }

//   //validating password
//   let pword_element = document.getElementById('pword');
//   //retrieves the input object with id pword

//   let pword_regex = /^[a-zA-Z0-9@&!*%$]{10,60}$/;

//   if (!pword_regex.test(pword_element.value)){
//     pword_element.value = "";
//     pword_element.focus();
//     pword_element.style.backgroundColor = "#890620";

//     // write a message directly onto the web page using the innerHTML property

// 		var pword_err = document.getElementById('pwordErr');

//     pword_err.innerHTML = "Password must only contain letters, numbers, @, &, !, *, %, and $.";

//     valid = false;
//   }

//   //validating first name
//   let fn_element = document.getElementById('fname');
//   //retrieves the input object with id fname

//   let fn_regex = /^[a-zA-Z'!-]{2,30}$/;

//   if (!fn_regex.test(fn_element.value)){
//     fn_element.value = "";
//     fn_element.focus();
//     fn_element.style.backgroundColor = "#890620";

//     // write a message directly onto the web page using the innerHTML property

// 		var fn_err = document.getElementById('fnErr');

//     fn_err.innerHTML = "First name must only contain letters, ', !, and -.";

//     valid = false;
//   }

//   //validating last name
//   let ln_element = document.getElementById('lname');
//   //retrieves the input object with id lname

//   let ln_regex = /^[a-zA-Z'!-]{2,50}$/;

//   if (!ln_regex.test(ln_element.value)){
//     ln_element.value = "";
//     ln_element.focus();
//     ln_element.style.backgroundColor = "#890620";

//     // write a message directly onto the web page using the innerHTML property

// 		var ln_err = document.getElementById('lnErr');

//     ln_err.innerHTML = "Last name must only contain letters, ', !, and -.";

//     valid = false;
//   }

//   //validating age
//   let age_element = document.getElementById('age');
//   //retrieves the input object with id age

//   let age_regex = /^[0-9]{2,3}$/;

//   if (!age_regex.test(age_element.value)){
//     age_element.value = "";
//     age_element.focus();
//     age_element.style.backgroundColor = "#890620";

//     // write a message directly onto the web page using the innerHTML property

// 		var age_err = document.getElementById('ageErr');

//     age_err.innerHTML = "Age must only contain numbers.";

//     valid = false;
//   }

//   //validating phone number
//   let phone_element = document.getElementById('phone');
//   //retrieves the input object with id phone

//   let phone_regex = /^\([0-9]{3}\)[0-9]{3}\-[0-9]{4}$/;

//   if (!phone_regex.test(phone_element.value)){
//     phone_element.value = "";
//     phone_element.focus();
//     phone_element.style.backgroundColor = "#890620";

//     // write a message directly onto the web page using the innerHTML property

// 		var phone_err = document.getElementById('phoneErr');

//     phone_err.innerHTML = "Phone number must be in the format: (000)000-0000.";

//     valid = false;
//   }
// }

// function clearErrors(){
// 	var errors = document.getElementsByClassName('error');
// 	for(var i = 0; i < errors.length; i++){
// 		errors[i].innerHTML = "";
// 	} 
// }