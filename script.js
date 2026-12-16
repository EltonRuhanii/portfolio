console.log("Hello from script.js")

const copyButton = document.querySelector(".copy-email");

copyButton.addEventListener("click", function () {
  navigator.clipboard.writeText("eltonruhani02@gmail.com");
  copyButton.textContent = "Copied!";
  console.log("Copied!")
  setTimeout(() => {
    copyButton.textContent = "Copy email!"
  }, 1000); 
});