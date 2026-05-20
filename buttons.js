document.addEventListener("DOMContentLoaded", () => {
  const digitalBtn = document.getElementById("digital-btn");
  const traditionalBtn = document.getElementById("traditional-btn");

  const digitalSection = document.getElementById("digital");
  const traditionalSection = document.getElementById("traditional");

  function setActive(mode) {
    if (mode === "digital") {
      digitalBtn.classList.add("active");
      traditionalBtn.classList.remove("active");

      digitalSection.classList.remove("hidden");
      traditionalSection.classList.add("hidden");
    } else {
      traditionalBtn.classList.add("active");
      digitalBtn.classList.remove("active");

      traditionalSection.classList.remove("hidden");
      digitalSection.classList.add("hidden");
    }
  }

  // default state
  setActive("digital");

  digitalBtn.addEventListener("click", () => setActive("digital"));
  traditionalBtn.addEventListener("click", () => setActive("traditional"));
});