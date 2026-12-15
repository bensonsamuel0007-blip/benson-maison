document.getElementById("bookingForm").addEventListener("submit", function(e){
    e.preventDefault();

var form = e.target;
var inputs = form.querySelectorAll("input, select, textarea");

var name = inputs[0] ? inputs[0].value : "";
var email = inputs[1] ? inputs[1].value : "";
var phone = inputs[2] ? inputs[2].value : "";
var room = inputs[3] ? inputs[3].value : "";
var checkin = inputs[4] ? inputs[4].value : "";
var checkout = inputs[5] ? inputs[5].value : "";
var message = inputs[6] ? inputs[6].value : "";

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
