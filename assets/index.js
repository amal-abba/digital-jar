const input = document.querySelector("input");
const list = document.querySelector(".items");

//
document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector("button");

  if (!button) {
    console.error("Button not found");
    return;
  }

  button.addEventListener("click", () => {
    console.log("heheeh");
  });
});
