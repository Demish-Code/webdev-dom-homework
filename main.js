import { getCommentsApi } from "./api.js";
import { setComments } from "./comments.js";
import { renderComments } from "./renderComments.js";
import { initUserFromLocalStorage } from "./user.js";

export function fetchAndRenderComments() {
  return getCommentsApi()
    .then(function (responseData) {
      const appComments = responseData.comments.map(function (comment) {
        return {
          name: comment.author.name,
          date: comment.date,
          text: comment.text,
          likes: comment.likes,
          isLiked: false,
          isLikeLoading: false,
        };
      });

      setComments(appComments);
      renderComments(fetchAndRenderComments, false);
    })
    .catch(function (error) {
      if (error.message === "Сервер сломался") {
        alert("Сервер сломался, попробуй позже");
      } else {
        alert("Кажется, у вас сломался интернет, попробуйте позже");
      }
    });
}

initUserFromLocalStorage();
renderComments(fetchAndRenderComments, true);
fetchAndRenderComments();