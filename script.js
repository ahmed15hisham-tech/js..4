//////////////////////signup///////////////////////////////////

function clearForm() {
  var nameInput = document.getElementById("signupName");
  var emailInput = document.getElementById("signupEmail");
  var passwordInput = document.getElementById("signupPassword");
  var loginEmailInput = document.getElementById("loginEmail");
  var loginPasswordInput = document.getElementById("loginPassword");

  if (nameInput) nameInput.value = null;
  if (emailInput) emailInput.value = null;
  if (passwordInput) passwordInput.value = null;
  if (loginEmailInput) loginEmailInput.value = null;
  if (loginPasswordInput) loginPasswordInput.value = null;
}




var signupBtn = document.getElementById("signupBtn");
if (signupBtn) {
  signupBtn.addEventListener("click", function (e) {
    var name = document.getElementById("signupName").value.trim();
    var email = document.getElementById("signupEmail").value.trim().toLowerCase();
    var password = document.getElementById("signupPassword").value.trim();
    var msgDiv = document.getElementById("signupMessage");

    if (name === "" || email === "" || password === "") {
      msgDiv.innerHTML = `<div class="alert bg-warning fw-bold w-50 m-auto text-center">Please fill in all fields.</div>`;
      return;
    }

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      msgDiv.innerHTML = `<div class="alert bg-warning w-50 m-auto text-center">Please enter a valid email address.</div>`;
      return;
    }

    if (password.length < 6) {
      msgDiv.innerHTML = `<div class="alert bg-warning w-50 m-auto text-center">Password must be at least 6 characters.</div>`;
      return;
    }

    var users = JSON.parse(localStorage.getItem("users")) || [];
    var exists = users.some(function (e) {
      return e.email === email;
    });
    if (exists) {
      msgDiv.innerHTML = `<div class="alert alert-warning text-center">This email is already registered. Please use another email.</div>`;
      return;
    }

    var user = { name, email, password };
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    msgDiv.innerHTML = `<div class="alert alert-success  w-50 m-auto text-center">Account created successfully! Redirecting...</div>`;
   clearForm()
    setTimeout(function () {
      window.location.href = "index.html";
    }, 2000);
  });
}

///////////////////////login///////////////////////////////////////////

var loginBtn = document.getElementById("loginBtn");
if (loginBtn) {
  loginBtn.addEventListener("click", function () {
    var email = document.getElementById("loginEmail").value.trim().toLowerCase();
    var password = document.getElementById("loginPassword").value.trim();
    var msgDivv = document.getElementById("loginMessage");

    if (email === "" || password === "") {
      msgDivv.innerHTML = `<div class="alert bg-warning fw-bold w-50 m-auto text-center">Please fill in all fields.</div>`;
      return;
    }

    var users = JSON.parse(localStorage.getItem("users")) || [];
    var user = users.find(function (e) {
      return e.email === email && e.password === password;
    });

    if (!user) {
      msgDivv.innerHTML = `<div class="alert alert-danger fw-bold w-50 m-auto text-center">Invalid email or password.</div>`;
      return;
    }
 localStorage.setItem("currentUser", JSON.stringify(user));
    
    msgDivv.innerHTML = `<div class="alert alert-success w-50 m-auto text-center">Login successful! Redirecting...</div>`;
   clearForm()
    setTimeout(function () {
      window.location.href = "home.html";
    }, 2000);
  });
}

/////////////////////////////Home////////////////////////////////////////

 document.addEventListener("DOMContentLoaded", function () {
  var currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (currentUser) {
    document.getElementById("Name").textContent = currentUser.name;
  }

  document.getElementById("logoutBtn").addEventListener("click", function () {
    window.location.href = "index.html";
  });
});
