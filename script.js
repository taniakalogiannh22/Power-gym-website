// Φόρτωση bookings από localStorage
let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

// ===============================
// ADD BOOKING
// ===============================
function addBooking(){
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let date = document.getElementById("date").value;
  let service = document.getElementById("service").value;

  if(name=="" || email=="" || date=="" || service==""){
    alert("Please fill all fields");
    return;
  }

  let booking = {
    name: name,
    email: email,
    service: service,
    date: date
  };

  bookings.push(booking);

  localStorage.setItem("bookings", JSON.stringify(bookings));

  showNotification("Booking successful!");

  // Καθαρισμός inputs
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("date").value = "";
  document.getElementById("service").value = "";

  // Εμφάνιση στην ίδια σελίδα
  showBookings();
}

// ===============================
// SHOW BOOKINGS
// ===============================
function showNotification(message){
  let notification = document.getElementById("notification");
  notification.textContent = message;
  notification.classList.add("show");

  // Μετά από 3 δευτερόλεπτα εξαφανίζεται
  setTimeout(() => {
    notification.classList.remove("show");
  }, 3000);
}
function showBookings(){
  let container = document.getElementById("bookings");
  if(!container) return;

  container.innerHTML = "";

  if(bookings.length === 0){
    container.innerHTML = "<p>No bookings yet.</p>";
    return;
  }

  for(let i=0; i<bookings.length; i++){
    let b = bookings[i];
    container.innerHTML +=
      "<div class='booking-card'>" +
        "<h3>"+ b.service +"</h3>" +
        "<p><strong>Name:</strong> "+ b.name +"</p>" +
        "<p><strong>Email:</strong> "+ b.email +"</p>" +
        "<p><strong>Date:</strong> "+ b.date +"</p>" +
        "<button onclick='deleteBooking("+i+")'>Delete</button>" +
      "</div>";
  }
}

// ===============================
// DELETE BOOKING
// ===============================
function deleteBooking(index){
  bookings.splice(index,1);
  localStorage.setItem("bookings", JSON.stringify(bookings));
  showBookings();
}