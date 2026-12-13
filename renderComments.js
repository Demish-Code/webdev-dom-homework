import { comments } from "./comments.js";
import { sanitizeHtml } from "./sanitize.js";
import { formatDate } from "./formatDate.js";
import { user } from "./user.js";
import { renderLoginComponent } from "./renderLogin.js";
import {
  initLikeListeners,
  initCommentReplyListeners,
  initFormListeners,
} from "./listeners.js";

export function renderComments(fetchAndRenderComments, isLoading = false) {
  const appElement = document.querySelector("#app");

  const commentsHtml = comments
    .map(function (comment, index) {
      return `
        <li data-index="${index}" class="comment">
          <div class="comment-header">
            <div>${sanitizeHtml(comment.name)}</div>
            <div>${formatDate(comment.date)}</div>
          </div>
          <div class="comment-body">
            <div class="comment-text">
              ${sanitizeHtml(comment.text)}
            </div>
          </div>
          <div class="comment-footer">
            <div class="likes">
              <span class="likes-counter">${comment.likes}</span>
              <button data-index="${index}" class="like-button ${
                comment.isLiked ? "-active-like" : ""
              } ${comment.isLikeLoading ? "-loading-like" : ""}"></button>
            </div>
          </div>
        </li>
      `;
    })
    .join("");

  const formOrAuthHtml = user
    ? `
      <div class="add-form">
        <input
          type="text"
          class="add-form-name"
          value="${sanitizeHtml(user.name)}"
          readonly
        />
        <textarea
          type="textarea"
          class="add-form-text"
          placeholder="Введите ваш коментарий"
          rows="4"
        ></textarea>
        <div class="add-form-row">
          <button class="add-form-button">Написать</button>
        </div>
      </div>
      <div class="form-loading" style="display: none;">
        Комментарий добавляется...
      </div>
    `
    : `
      <p class="auth-notice">
        Чтобы добавить комментарий,
        <button class="auth-notice-link" id="auth-link">авторизуйтесь</button>
      </p>
    `;

  appElement.innerHTML = `
    <div class="container">
      ${
        isLoading
          ? `<div class="comments-loading">Пожалуйста, подождите, загружаю комментарии...</div>`
          : ""
      }
      <ul class="comments">
        ${commentsHtml}
      </ul>
      ${!isLoading ? formOrAuthHtml : ""}
    </div>
  `;

  if (!isLoading) {
    initLikeListeners(fetchAndRenderComments);
    initCommentReplyListeners();

    if (user) {
      initFormListeners(fetchAndRenderComments);
    } else {
      const authLinkElement = document.querySelector("#auth-link");
      if (authLinkElement) {
        authLinkElement.addEventListener("click", function () {
          renderLoginComponent(fetchAndRenderComments);
        });
      }
    }
  }
}