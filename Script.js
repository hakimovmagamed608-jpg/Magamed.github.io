// Регистрация пользователя
function register() {
    const user = document.getElementById('regUser').value;
    const pass = document.getElementById('regPass').value;

    if (user === "" || pass === "") {
        alert("Заполни все поля!");
        return;
    }

    localStorage.setItem("username", user);
    localStorage.setItem("password", pass);

    document.getElementById("msg").innerText = "Ваш акаунт подтверждён!";
    document.getElementById("msg").style.color = "green";
}

// Вход пользователя
function login() {
    const user = document.getElementById('logUser').value;
    const pass = document.getElementById('logPass').value;

    const savedUser = localStorage.getItem("username");
    const savedPass = localStorage.getItem("password");

    if (user === savedUser && pass === savedPass) {
        document.getElementById("msg").innerText = "Вход выполнен!";
        document.getElementById("msg").style.color = "green";
    } else {
        document.getElementById("msg").innerText = "Неверные данные!";
        document.getElementById("msg").style.color = "red";
    }
}