let id = (id) => document.getElementById(id);
let classes = (classes) => document.getElementsByClassName(classes);

let username = id("username"),
    email = id("email"),
    password = id("password"),
    confirm_password = id("confirm_password"), // Новое поле
    form = id("form"),
    errorMsg = classes("error"),
    successIcon = classes("success-icon"),
    failureIcon = classes("failure-icon");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Базовые проверки на пустоту
    engine(username, 0, "Username cannot be blank");
    engine(email, 1, "Email cannot be blank");
    engine(password, 2, "Password cannot be blank");
    engine(confirm_password, 3, "Confirm Password cannot be blank");

    // Задание 1: Проверка пароля на сложность 
    // (Минимум 8 символов, хотя бы одна буква и одна цифра)
    let passVal = password.value.trim();
    let passRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;
    
    if (passVal !== "" && !passRegex.test(passVal)) {
        errorMsg[2].innerHTML = "Min 8 chars, 1 uppercase, 1 lowercase, 1 number";
        password.style.border = "2px solid red";
        failureIcon[2].style.opacity = "1";
        successIcon[2].style.opacity = "0";
    }

    // Задание 2: Подтверждение пароля (проверка на совпадение)
    if (confirm_password.value.trim() !== "" && password.value !== confirm_password.value) {
        errorMsg[3].innerHTML = "Passwords do not match";
        confirm_password.style.border = "2px solid red";
        failureIcon[3].style.opacity = "1";
        successIcon[3].style.opacity = "0";
    }

    // Задание 4: Если все данные валидны, сохраняем в localStorage и переходим на новую страницу
    if (username.value.trim() !== "" && email.value.trim() !== "" && 
        passRegex.test(passVal) && password.value === confirm_password.value) {
        
        localStorage.setItem("username", username.value);
        localStorage.setItem("email", email.value);
        
        // Переход на новую html-страницу
        window.location.href = "profile.html";
    }
});

// Базовая функция проверки на пустоту
let engine = (id, serial, message) => {
    if (id.value.trim() === "") {
        errorMsg[serial].innerHTML = message;
        id.style.border = "2px solid red";
        failureIcon[serial].style.opacity = "1";
        successIcon[serial].style.opacity = "0";
    } else {
        errorMsg[serial].innerHTML = "";
        id.style.border = "2px solid green";
        failureIcon[serial].style.opacity = "0";
        successIcon[serial].style.opacity = "1";
    }
};

// Задание 3: Подтверждение регистрации на почту
function sendMail() {
    // Заменяем плейсхолдер из PDF на реальный id элемента (email)
    var body = document.getElementById("email").value; 
    window.location.href = "mailto:rfunn2021@gmail.com?subject=Happy New Year&body=" + body;
}
