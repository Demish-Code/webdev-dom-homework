import { setToken } from "./api.js";

export let user = null;

export function setUser(newUser) {
  user = newUser;

  if (newUser) {
    setToken(newUser.token);
    localStorage.setItem("user", JSON.stringify(newUser));
  } else {
    setToken("");
    localStorage.removeItem("user");
  }
}

export function initUserFromLocalStorage() {
  const storedUser = localStorage.getItem("user");

  if (storedUser) {
    try {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
    } catch (error) {
      setUser(null);
    }
  }
}