const searchbox = document.getElementById("search");
const events = [
   {
      name: "Hackathon",
      category: "Technical",
      date: "2026-06-08",
      location: "Hyderabad",
      seats: 30
   },
   {
      name: "Music Night",
      category: "Entertainment",
      date: "2026-06-10",
      location: "Vijayawada",
      seats: 50
   }
]
window.onload = () => {
   alert('page loaded')
   renderEvents(events)
}

function renderEvents(events) {
   const container = document.getElementById("eventContainer")
   container.innerHTML = ""
   events.forEach(event => {
      const card = document.createElement('div')
      card.classList.add("card")
      card.innerHTML = `
     <h3>${event.name}</h3>
      <p>${event.category}</p>
      <p>${event.date}</p>
      <p>${event.location}</p>
      <p>Seats: ${event.seats}</p>
      <button onclick="registerEvent()">Register</button>
     `;
      container.appendChild(card);
      const button =
         card.querySelector("button");

      button.addEventListener("click", () => {
         registerEvent(event);
      });

      if (event.seats <= 0) {
         button.disabled = true;
         button.textContent = "Full";
      }

      container.appendChild(card);
   })

}
searchbox.addEventListener("input", () => {

   const text = searchbox.value.toLowerCase();
   const filteredEvents = events.filter(event =>
      event.name.toLowerCase().includes(text) ||
      event.category.toLowerCase().includes(text) ||
      event.location.toLowerCase().includes(text)
   );
   renderEvents(filteredEvents)
})

function registerEvent(event) {

   if (event.seats <= 0) {
      alert("No seats available");
      return;
   }

   selectedEvent = event;

   document.getElementById(
      "selectedEvent"
   ).textContent =
      `Register for ${event.name}`;

   document.getElementById(
      "registerForm"
   ).style.display = "block";
}

document
   .getElementById("registerForm")
   .addEventListener("submit", (e) => {

      e.preventDefault();

      const name =
         document.getElementById("name").value;

      const email =
         document.getElementById("email").value;

      if (!name || !email) {
         alert("Fill all fields");
         return;
      }

      selectedEvent.seats--;

      alert("Registration Successful");

      document.getElementById(
         "registerForm"
      ).style.display = "none";

      document.getElementById("registerForm")
         .reset();

      renderEvents();
   });