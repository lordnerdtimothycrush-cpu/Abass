 /* ===================================
   ABASS AUTO MECHANIC
   WEBSITE JAVASCRIPT
=================================== */


const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.onclick = function () {
navigation.classList.toggle("active");

if (navigation.classList.contains("active")) {
    menuToggle.textContent = "✕";
} else {
    menuToggle.textContent = "☰";
}

};

const navigationLinks = document.querySelectorAll("#navigation a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navigation.classList.remove("active");

        menuToggle.innerHTML = "☰";

    });

});


/* AUTOMATIC COPYRIGHT YEAR */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


revealElements.forEach(function(element) {

    observer.observe(element);

});


/* WHATSAPP CONTACT FORM */

/*
The contact number below is a public directory
listing previously found for the business.
Confirm it with the owner before using this demo.
*/

const businessNumber = "2348057537910";

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();
    
    const name = document.getElementById("customerName").value.trim();

    const phone = document.getElementById("customerPhone").value.trim();

    const service = document.getElementById("serviceType").value;

    const message = document.getElementById("customerMessage").value.trim();


    if (!name || !phone || !service || !message) {

        alert("Please complete all the fields.");

        return;

    }


    const whatsappMessage =

        "Hello, I would like to make an enquiry.%0A%0A" +

        "Name: " + encodeURIComponent(name) + "%0A" +

        "Phone: " + encodeURIComponent(phone) + "%0A" +

        "Service: " + encodeURIComponent(service) + "%0A" +

        "Message: " + encodeURIComponent(message);


    const whatsappURL =

        "https://wa.me/" + businessNumber +

        "?text=" + whatsappMessage;


    window.open(whatsappURL, "_blank");

});
