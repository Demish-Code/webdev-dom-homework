const commentsHost = "https://wedev-api.sky.pro/api/v2/danya-demish/comments";
const userHost = "https://wedev-api.sky.pro/api/user";

export let token = "";

export function setToken(newToken) {
  token = newToken;
}

export function getCommentsApi() {
  return fetch(commentsHost, {
    method: "GET",
  }).then(function (response) {
    if (response.status === 500) {
      throw new Error("Сервер сломался");
    }
    if (!response.ok) {
      throw new Error("Неизвестная ошибка");
    }
    return response.json();
  });
}

export function postCommentApi(text) {
  return fetch(commentsHost, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      text: text,
      forceError: true,
    }),
  }).then(function (response) {
    if (response.status === 400) {
      throw new Error("Неверный запрос");
    }
    if (response.status === 500) {
      throw new Error("Сервер сломался");
    }
    if (!response.ok) {
      throw new Error("Неизвестная ошибка");
    }
    return response.json();
  });
}

export function loginApi(login, password) {
  return fetch(`${userHost}/login`, {
    method: "POST",
    body: JSON.stringify({
      login: login,
      password: password,
    }),
  }).then(function (response) {
    if (response.status === 400) {
      throw new Error("Неверный логин или пароль");
    }
    if (response.status === 500) {
      throw new Error("Сервер сломался");
    }
    if (!response.ok) {
      throw new Error("Неизвестная ошибка");
    }
    return response.json();
  });
}

export function registerApi(login, name, password) {
  return fetch(userHost, {
    method: "POST",
    body: JSON.stringify({
      login: login,
      name: name,
      password: password,
    }),
  }).then(function (response) {
    if (response.status === 400) {
      throw new Error("Пользователь с таким логином уже существует");
    }
    if (response.status === 500) {
      throw new Error("Сервер сломался");
    }
    if (!response.ok) {
      throw new Error("Неизвестная ошибка");
    }
    return response.json();
  });
}