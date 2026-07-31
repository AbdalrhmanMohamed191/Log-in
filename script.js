const form = document.getElementById("loginForm");
const loader = document.getElementById("loader");
const title = document.getElementById("title");
const username = document.getElementById("username");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    
    const name = username.value;
    form.style.display = "none";
    loader.style.display = "block";


    setTimeout(() => {
        loader.style.display = "none";
        title.textContent = `Hello ${name} 👋`;
    }, 5000);
});