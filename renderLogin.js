import { loginApi, registerApi } from "./api.js";
import { setUser } from "./user.js";

let isLoginMode = true;

export function renderLoginComponent(fetchAndRenderComments) {
  const appElement = document.querySelector("#app");

  const loginHtml = `
    <div class="container">
      <div class="add-form auth-form">
        <h2 class="auth-title">${isLoginMode ? "Форма входа" : "Форма регистрации"}</h2>
        
        ${
          !isLoginMode
            ? `<input type="text" class="add-form-name auth-input" id="name-input" placeholder="Введите имя" />`
            : ""
        }
        <input type="text" class="add-form-name auth-input" id="login-input" placeholder="Введите логин" />
        <input type="password" class="add-form-name auth-input" id="password-input" placeholder="Введите пароль" />
        
        <div class="add-form-row">
          <button class="add-form-button" id="auth-button">
            ${isLoginMode ? "Войти" : "Зарегистрироваться"}
          </button>
        </div>
        
        <div class="auth-toggle">
          <button class="auth-toggle-button" id="toggle-auth-mode">
            ${isLoginMode ? "Зарегистрироваться" : "Войти"}
          </button>
        </div>
      </div>
    </div>
  `;

  appElement.innerHTML = loginHtml;

  const authButtonElement = document.querySelector("#auth-button");
  const toggleAuthModeElement = document.querySelector("#toggle-auth-mode");
  const loginInputElement = document.querySelector("#login-input");
  const passwordInputElement = document.querySelector("#password-input");
  const nameInputElement = document.querySelector("#name-input");

  toggleAuthModeElement.addEventListener("click", function () {
    isLoginMode = !isLoginMode;
    renderLoginComponent(fetchAndRenderComments);
  });

  authButtonElement.addEventListener("click", function () {
    const login = loginInputElement.value.trim();
    const password = passwordInputElement.value.trim();
    const name = nameInputElement ? nameInputElement.value.trim() : "";

    if (login === "" || password === "" || (!isLoginMode && name === "")) {
      alert("Пожалуйста, заполните все поля");
      return;
    }

    if (isLoginMode) {
      loginApi(login, password)
        .then(function (responseData) {
          setUser(responseData.user);
          fetchAndRenderComments();
        })
        .catch(function (error) {
          if (error.message === "Неверный логин или пароль") {
            alert("Неверный логин или пароль");
          } else if (error.message === "Сервер сломался") {
            alert("Сервер сломался, попробуй позже");
          } else {
            alert("Кажется, у вас сломался интернет, попробуйте позже");
          }
        });
    } else {
      registerApi(login, name, password)
        .then(function (responseData) {
          setUser(responseData.user);
          fetchAndRenderComments();
        })
        .catch(function (error) {
          if (error.message === "Пользователь с таким логином уже существует") {
            alert("Пользователь с таким логином уже существует");
          } else if (error.message === "Сервер сломался") {
            alert("Сервер сломался, попробуй позже");
          } else {
            alert("Кажется, у вас сломался интернет, попробуйте позже");
          }
        });
    }
  });
}