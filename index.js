document.getElementById("bookingForm").addEventListener("submit", function(e){
    e.preventDefault();


var name = document.getElementById("name").value;
var email = document.getElementById("email").value;
var phone = document.getElementById("phone").value;
var room = document.getElementById("room").value;
var checkin = document.getElementById("checkin").value;
var checkout = document.getElementById("checkout").value;
var message = document.getElementById("message").value;

var myNumber= "2349065110194";

var text = "Hello I want to Book a room%0A%0A" +
    "Name: " + name  + "\n" +
    "Email: " + email + "\n" +
    "Phone:  " + phone + "\n" +
    "Checkin: " + checkin + "\n" +
    "Checkout: " + checkout + "\n" +
    "Room: " + room + "\n" +
    "Message: " + message;

window.open("https://wa.me/" + myNumber + "?text=" + encodeURIComponent(text), "_blank")
});
