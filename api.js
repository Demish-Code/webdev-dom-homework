const host = "https://wedev-api.sky.pro/api/v1/danya-demish/comments";

export function getCommentsApi() {
  return fetch(host, {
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

export function postCommentApi(name, text) {
  return fetch(host, {
    method: "POST",
    body: JSON.stringify({
      name: name,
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