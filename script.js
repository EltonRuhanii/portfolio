const copyButton = document.querySelector(".copy-email");

copyButton.addEventListener("click", function () {
  navigator.clipboard.writeText("eltonruhani02@gmail.com");
  copyButton.textContent = "Copied!";
  setTimeout(() => {
    copyButton.textContent = "Copy email"
  }, 1000); 
});

const currentYear = new Date().getFullYear()
const yearSpan = document.querySelector(".year")
yearSpan.textContent = currentYear