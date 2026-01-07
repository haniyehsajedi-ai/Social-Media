const dropdown = document.getElementById("dropdown");
const header = document.getElementById("dropdownHeader");

header.addEventListener("click", () => {
  dropdown.classList.toggle("active");
});
