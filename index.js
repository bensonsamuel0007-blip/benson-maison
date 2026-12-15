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

var text = "Hello Benson Maison, I want to Book a room\n" +
    "Name: " + name  + "\n" +
    "Email: " + email + "\n" +
    "Phone:  " + phone + "\n" +
     "Room: " + room + "\n" +
    "Checkin: " + checkin + "\n" +
    "Checkout: " + checkout + "\n" +
    "Message: " + message;

    alert(text);

window.open("https://wa.me/2349065110194?text=" + encodeURIComponent(text), "_blank")
});
