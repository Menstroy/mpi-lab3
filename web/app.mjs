import { toSeconds } from "./duration.mjs";

const form = document.querySelector("form");
const field = document.querySelector("#duration");
const result = document.querySelector("#result");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  try {
    result.textContent = `${toSeconds(field.value)} с`;
    field.removeAttribute("aria-invalid");
    delete result.dataset.error;
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    field.setAttribute("aria-invalid", "true");
    result.dataset.error = "";
    result.textContent = error.message;
  }
});
