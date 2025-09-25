document.getElementById("bookingForm").addEventListener("submit", function(e){
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let checkin = document.getElementById("checkin").value;
  let checkout = document.getElementById("checkout").value;
  let guests = document.getElementById("guests").value;
  let roomType = document.getElementById("roomType").value;

  if(new Date(checkout) <= new Date(checkin)){
    alert("Checkout date must be after check-in date!");
    return;
  }

  document.getElementById("confirmation").innerHTML = 
    `✅ Thank you, <b>${name}</b>! Your booking for a <b>${roomType}</b> room from 
     <b>${checkin}</b> to <b>${checkout}</b> for <b>${guests}</b> guest(s) is confirmed.`;
  
  document.getElementById("bookingForm").reset();
});
