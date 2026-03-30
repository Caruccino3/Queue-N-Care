// ===== Queue-N-Care Script =====
// All data and logic for the prototype

// --- Editable Data Arrays ---
// Edit these arrays to change the services, doctors, and prices shown on the site.

const services = [
  {
    name: "General Consultation",
    description: "Basic health check-up and consultation with a doctor.",
    price: 500
  },

  {
    name: "Prenatal Care",
    description: "Regular check-up for expectant mothers.",
    price: 600
  },
  {
    name: "Vaccination",
    description: "Immunization services for children and adults.",
    price: 350
  },
  {
    name: "Blood Pressure Monitoring",
    description: "Blood pressure check and health advice.",
    price: 200
  },
  {
    name: "Laboratory Tests",
    description: "Basic lab tests including blood work and urinalysis.",
    price: 1000
  }
];

const doctors = [
  {
    name: "Dr. Maria Santos",
    specialty: "General Medicine",
    schedule: "Mon, Wed, Fri — 8:00 AM to 12:00 PM"
  },
  {
    name: "Dr. Jose Reyes",
    specialty: "Dentistry",
    schedule: "Tue, Thu — 9:00 AM to 3:00 PM"
  },
  {
    name: "Dr. Ana Cruz",
    specialty: "OB-GYN",
    schedule: "Mon, Thu — 1:00 PM to 5:00 PM"
  },
  {
    name: "Dr. Ramon Dela Cruz",
    specialty: "Pediatrics",
    schedule: "Wed, Fri — 8:00 AM to 12:00 PM"
  }
];

// --- Helper: Get price for a service by name ---
function getServicePrice(serviceName) {
  const service = services.find(s => s.name === serviceName);
  return service ? service.price : 0;
}

// --- Render Services Page ---
function renderServices() {
  const container = document.getElementById("services-list");
  if (!container) return;

  services.forEach(service => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${service.name}</h3>
      <p>${service.description}</p>
      <p><strong>Estimated Price:</strong> PHP ${service.price.toLocaleString()}</p>
    `;
    container.appendChild(card);
  });
}

// --- Render Doctors Page ---
function renderDoctors() {
  const container = document.getElementById("doctors-list");
  if (!container) return;

  doctors.forEach(doctor => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${doctor.name}</h3>
      <p><strong>Specialty:</strong> ${doctor.specialty}</p>
      <p><strong>Schedule:</strong> ${doctor.schedule}</p>
    `;
    container.appendChild(card);
  });
}

// --- Populate Booking Form Dropdowns ---
function populateBookingForm() {
  const serviceSelect = document.getElementById("service");
  const doctorSelect = document.getElementById("doctor");
  if (!serviceSelect || !doctorSelect) return;

  // Populate services dropdown
  services.forEach(service => {
    const option = document.createElement("option");
    option.value = service.name;
    option.textContent = `${service.name} (PHP ${service.price.toLocaleString()})`;
    serviceSelect.appendChild(option);
  });

  // Populate doctors dropdown
  doctors.forEach(doctor => {
    const option = document.createElement("option");
    option.value = doctor.name;
    option.textContent = `${doctor.name} — ${doctor.specialty}`;
    doctorSelect.appendChild(option);
  });
}

// --- Handle Booking Form Submission ---
function handleBooking(event) {
  event.preventDefault();

  // Collect form data
  const appointment = {
    fullName: document.getElementById("fullName").value,
    contact: document.getElementById("contact").value,
    email: document.getElementById("email").value,
    service: document.getElementById("service").value,
    doctor: document.getElementById("doctor").value,
    date: document.getElementById("date").value,
    time: document.getElementById("time").value,
    cost: getServicePrice(document.getElementById("service").value)
  };

  // Load existing appointments from LocalStorage
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

  // Add the new appointment
  appointments.push(appointment);

  // Save back to LocalStorage
  localStorage.setItem("appointments", JSON.stringify(appointments));

  // Show confirmation message
  const confirmation = document.getElementById("confirmation");
  confirmation.style.display = "block";
  confirmation.textContent =
    `Appointment booked successfully! ${appointment.fullName}, your ${appointment.service} ` +
    `with ${appointment.doctor} is scheduled on ${appointment.date} at ${appointment.time}. ` +
    `Estimated cost: PHP ${appointment.cost.toLocaleString()}.`;

  // Reset the form
  event.target.reset();
}

// --- Render Appointments Page ---
function renderAppointments() {
  const upcomingBody = document.getElementById("upcoming-body");
  const pastBody = document.getElementById("past-body");
  const queueIndicator = document.getElementById("queue-indicator");
  if (!upcomingBody || !pastBody) return;

  // Load appointments from LocalStorage
  const appointments = JSON.parse(localStorage.getItem("appointments")) || [];

  // Get today's date string (YYYY-MM-DD) for comparison
  const today = new Date();
  const todayStr = today.toISOString().split("T")[0];

  let upcomingCount = 0;
  let pastCount = 0;
  let todayCount = 0;

  appointments.forEach(appt => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${appt.service}</td>
      <td>${appt.doctor}</td>
      <td>${appt.date}</td>
      <td>${appt.time}</td>
      <td>PHP ${appt.cost.toLocaleString()}</td>
    `;

    // Compare appointment date to today
    if (appt.date >= todayStr) {
      upcomingBody.appendChild(row);
      upcomingCount++;
    } else {
      pastBody.appendChild(row);
      pastCount++;
    }

    // Count today's appointments
    if (appt.date === todayStr) {
      todayCount++;
    }
  });

  // Show "no appointments" messages if empty
  if (upcomingCount === 0) {
    upcomingBody.innerHTML = '<tr><td colspan="5" class="no-data">No upcoming appointments.</td></tr>';
  }
  if (pastCount === 0) {
    pastBody.innerHTML = '<tr><td colspan="5" class="no-data">No past appointments.</td></tr>';
  }

  // Queue indicator — shows today's scheduled appointments
  if (queueIndicator) {
    queueIndicator.textContent = `Appointments scheduled today: ${todayCount}`;
  }
}

// --- Initialize on Page Load ---
document.addEventListener("DOMContentLoaded", function () {
  renderServices();
  renderDoctors();
  populateBookingForm();
  renderAppointments();

  // Attach form submit handler if booking form exists
  const bookingForm = document.getElementById("booking-form");
  if (bookingForm) {
    bookingForm.addEventListener("submit", handleBooking);
  }
});
