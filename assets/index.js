document.addEventListener("DOMContentLoaded", () => {
  const goalInput = document.getElementById("goalInput");
  const currentInput = document.getElementById("currentInput");
  const addInput = document.getElementById("addInput");
  const button = document.getElementById("calculateBtn");
  const result = document.getElementById("result");

  button.addEventListener("click", () => {
    const goal = Number(goalInput.value);
    const current = Number(currentInput.value);
    const addAmount = Number(addInput.value);

    if (goal === 0 || addAmount === 0) {
      result.textContent = "Please enter valid numbers 😊";
      return;
    }

    let total = current + addAmount;

    if (total >= goal) {
      result.textContent = "🎉 Goal Reached! Total: ₦" + total;
    } else {
      result.textContent = "💰 Current Savings: ₦" + total;
    }
  });
});
