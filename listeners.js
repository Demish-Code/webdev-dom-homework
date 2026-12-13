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

export function initLikeListeners(fetchAndRenderComments) {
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
      renderComments(fetchAndRenderComments);

      delay(2000).then(function () {
        if (comment.isLiked) {
          comment.likes -= 1;
          comment.isLiked = false;
        } else {
          comment.likes += 1;
          comment.isLiked = true;
        }

        comment.isLikeLoading = false;
        renderComments(fetchAndRenderComments);
      });
    });
  }
}

export function initCommentReplyListeners() {
  const commentElements = document.querySelectorAll(".comment");
  const commentInputElement = document.querySelector(".add-form-text");

  for (const commentElement of commentElements) {
    commentElement.addEventListener("click", function () {
      if (!commentInputElement) {
        return;
      }

      const index = commentElement.dataset.index;
      const targetComment = comments[index];

      commentInputElement.value = `> ${targetComment.name}: ${targetComment.text}\n\n`;
    });
  }
}

export function initFormListeners(fetchAndRenderComments) {
  const formElement = document.querySelector(".add-form");
  const formLoadingElement = document.querySelector(".form-loading");
  const commentInputElement = document.querySelector(".add-form-text");
  const addButtonElement = document.querySelector(".add-form-button");

  if (!addButtonElement || !commentInputElement) {
    return;
  }

  function addComment() {
    const trimmedComment = commentInputElement.value.trim();

    if (trimmedComment === "") {
      commentInputElement.classList.add("-error");
      commentInputElement.style.backgroundColor = "#ffb8b8";
      return;
    }

    formElement.style.display = "none";
    formLoadingElement.style.display = "block";

    postCommentApi(trimmedComment)
      .then(function () {
        return fetchAndRenderComments();
      })
      .then(function () {
        formElement.style.display = "flex";
        formLoadingElement.style.display = "none";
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
          alert("Комментарий должен быть не короче 3 символов");
        } else {
          alert("Кажется, у вас сломался интернет, попробуйте позже");
        }
      });
  }

  function handleCommentInput() {
    commentInputElement.classList.remove("-error");
    commentInputElement.style.backgroundColor = "";
  }

  addButtonElement.addEventListener("click", addComment);
  commentInputElement.addEventListener("input", handleCommentInput);
}