function toggle() {
    document.getElementById("container").classList.toggle("active");
}


function login() {
    const username = document.getElementById("login-username").value;
    const password = document.getElementById("login-password").value;

    console.log(username);
    console.log(password);
    
}

function register() {
    const username = document.getElementById("register-username").value;
    const email = document.getElementById("register-email").value;
    const password = document.getElementById("register-password").value;

    if (!verifyEmail(email)) return;

    console.log(username, email, password);
}

function verifyEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showAlert("Por favor, insira um email válido.");
        return false;
    }
    return true;
}