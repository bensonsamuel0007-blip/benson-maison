document.getElementById("bookingForm").addEventListener("submit", function(e){
    e.preventDefault();


var name = document.getElementById("name").value;
var email = document.getElementById("email").value;
var phone = document.getElementById("phone").value;
var room = document.getElementById("room").value;
var message = document.getElementById("message").value;

var myNumber= "2349065110194";

var text = "Hello I want to Book a room%0A%0A" +
    "Name: " + name  + "%0A" +
    "Email: " + email + "%0A" +
    "Phone:  " + phone + "%0A" +
    "Checkin: " + checkin + "%0A" +
    "Checkout: " + checkout + "%0A" +
    "Room: " + room + "%0A" +
    "Message: " + message;

window.open("https://wa.me/" + myNumber + "?text" + text, "_blank")
});
