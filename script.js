// Floating animation on load
window.addEventListener("load", () => {
  const elements = document.querySelectorAll(".floating");
  elements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add("show");
    }, index * 300); // delay for each element
  });
});



// Floating animation (same as index)
window.addEventListener("load", () => {
  const elements = document.querySelectorAll(".floating");
  elements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add("show");
    }, index * 300);
  });
});

// Donor Form Validation
document.addEventListener("DOMContentLoaded", () => {
  const donorForm = document.getElementById("donorForm");
  const message = document.getElementById("formMessage");

  donorForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const age = parseInt(document.getElementById("age").value.trim());
    const gender = document.getElementById("gender").value;
    const blood = document.getElementById("blood").value;
    const contact = document.getElementById("contact").value.trim();
    const city = document.getElementById("city").value.trim();

    if (!name || !age || !gender || !blood || !contact || !city) {
      message.textContent = "⚠️ Please fill all fields.";
      message.style.color = "red";
      return;
    }

    if (age < 18 || age > 60) {
      message.textContent = "⚠️ Donor age must be between 18 and 60.";
      message.style.color = "red";
      return;
    }

    if (!/^[0-9]{10,15}$/.test(contact)) {
      message.textContent = "⚠️ Enter a valid contact number.";
      message.style.color = "red";
      return;
    }

    // If all good
    message.textContent = "✅ Thank you for registering as a donor!";
    message.style.color = "green";
    donorForm.reset();
  });
});


// Floating animation (same)
window.addEventListener("load", () => {
  const elements = document.querySelectorAll(".floating");
  elements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add("show");
    }, index * 300);
  });
});

// Dummy Donors Data
const donors = [
  { name: "Ali Khan", age: 25, gender: "Male", blood: "A+", contact: "03001234567", city: "Lahore" },
  { name: "Sara Ahmed", age: 30, gender: "Female", blood: "B+", contact: "03211234567", city: "Karachi" },
  { name: "Usman Malik", age: 28, gender: "Male", blood: "O-", contact: "03451234567", city: "Islamabad" },
  { name: "Ayesha Noor", age: 22, gender: "Female", blood: "AB+", contact: "03161234567", city: "Lahore" },
  { name: "Hamza Ali", age: 35, gender: "Male", blood: "O+", contact: "03341234567", city: "Faisalabad" }
];

// Display Donors
const donorCards = document.getElementById("donorCards");
function displayDonors(list) {
  donorCards.innerHTML = "";
  if (list.length === 0) {
    donorCards.innerHTML = "<p>No donors found ❌</p>";
    return;
  }
  list.forEach(donor => {
    const card = document.createElement("div");
    card.classList.add("donor-card");
    card.innerHTML = `
      <h3>${donor.name}</h3>
      <p>Age: ${donor.age}</p>
      <p>Gender: ${donor.gender}</p>
      <p>Blood Group: <strong>${donor.blood}</strong></p>
      <p>City: ${donor.city}</p>
      <p>📞 ${donor.contact}</p>
    `;
    donorCards.appendChild(card);
  });
}
displayDonors(donors);

// Search Function
document.getElementById("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const blood = document.getElementById("searchBlood").value;
  const city = document.getElementById("searchCity").value.toLowerCase();

  const filtered = donors.filter(donor => {
    return (blood === "" || donor.blood === blood) &&
           (city === "" || donor.city.toLowerCase().includes(city));
  });

  displayDonors(filtered);
});

// Countdown Timer
let eventDate = new Date("Oct 30, 2025 10:00:00").getTime();

let timer = setInterval(() => {
  let now = new Date().getTime();
  let distance = eventDate - now;

  let days = Math.floor(distance / (1000 * 60 * 60 * 24));
  let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("timer").innerHTML = 
    `${days}d : ${hours}h : ${minutes}m : ${seconds}s`;

  if (distance < 0) {
    clearInterval(timer);
    document.getElementById("timer").innerHTML = "Camp Ongoing!";
  }
}, 1000);
