//your JS code here. If required.

const links = document.querySelectorAll(".blog-card a");

links.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();
        alert("Blog link clicked!");
    });
});