import { comments } from "./comments.js";
import { renderComments } from "./renderComments.js";
import { postCommentApi } from "./api.js";

function delay(interval = 300) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve();
    }, interval);
  });
}

export function initLikeListeners() {
  const likeButtonElements = document.querySelectorAll(".like-button");

  for (const likeButtonElement of likeButtonElements) {
    likeButtonElement.addEventListener("click", function (event) {
      event.stopPropagation();

      const index = likeButtonElement.dataset.index;
      const comment = comments[index];

      if (comment.isLikeLoading) {
        return;
      }

      comment.isLikeLoading = true;
      renderComments();

      delay(2000).then(function () {
        if (comment.isLiked) {
          comment.likes -= 1;
          comment.isLiked = false;
        } else {
          comment.likes += 1;
          comment.isLiked = true;
        }

        comment.isLikeLoading = false;
        renderComments();
      });
    });
  }
}

export function initCommentReplyListeners() {
  const commentElements = document.querySelectorAll(".comment");
  const commentInputElement = document.querySelector(".add-form-text");

  for (const commentElement of commentElements) {
    commentElement.addEventListener("click", function () {
      const index = commentElement.dataset.index;
      const targetComment = comments[index];

      commentInputElement.value = `> ${targetComment.name}: ${targetComment.text}\n\n`;
    });
  }
}

export function initFormListeners(fetchAndRenderComments) {
  const formElement = document.querySelector(".add-form");
  const formLoadingElement = document.querySelector(".form-loading");
  const nameInputElement = document.querySelector(".add-form-name");
  const commentInputElement = document.querySelector(".add-form-text");
  const addButtonElement = document.querySelector(".add-form-button");

  function addComment() {
    const trimmedName = nameInputElement.value.trim();
    const trimmedComment = commentInputElement.value.trim();

    if (trimmedName === "" || trimmedComment === "") {
      if (trimmedName === "") {
        nameInputElement.classList.add("-error");
        nameInputElement.style.backgroundColor = "#ffb8b8";
      }
      if (trimmedComment === "") {
        commentInputElement.classList.add("-error");
        commentInputElement.style.backgroundColor = "#ffb8b8";
      }
      return;
    }

    formElement.style.display = "none";
    formLoadingElement.style.display = "block";

    postCommentApi(trimmedName, trimmedComment)
      .then(function () {
        return fetchAndRenderComments();
      })
      .then(function () {
        formElement.style.display = "flex";
        formLoadingElement.style.display = "none";

        nameInputElement.value = "";
        commentInputElement.value = "";
      })
      .catch(function (error) {
        if (error.message === "Сервер сломался") {
          addComment();
          return;
        }

        formElement.style.display = "flex";
        formLoadingElement.style.display = "none";

        if (error.message === "Неверный запрос") {
          alert("Имя и комментарий должны быть не короче 3 символов");
        } else {
          alert("Кажется, у вас сломался интернет, попробуйте позже");
        }
      });
  }

  function handleNameInput() {
    nameInputElement.classList.remove("-error");
    nameInputElement.style.backgroundColor = "";
  }

  function handleCommentInput() {
    commentInputElement.classList.remove("-error");
    commentInputElement.style.backgroundColor = "";
  }

  addButtonElement.addEventListener("click", addComment);
  nameInputElement.addEventListener("input", handleNameInput);
  commentInputElement.addEventListener("input", handleCommentInput);
}