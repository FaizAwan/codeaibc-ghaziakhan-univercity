/* Reservation form: validate input and save demo bookings to localStorage. */
(function () {
  "use strict";
  var form = document.getElementById("reserveForm");
  var status = document.getElementById("reserveStatus");
  if (!form) return;

  function setError(id, show) {
    var input = document.getElementById(id);
    var err = form.querySelector('.field-error[data-for="' + id + '"]');
    if (input) input.setAttribute("aria-invalid", show ? "true" : "false");
    if (err) err.hidden = !show;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var valid = true;

    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var date = form.date.value;
    var time = form.time.value;
    var guests = form.guests.value;

    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var chosen = date ? new Date(date + "T00:00:00") : null;

    if (!name) { setError("rName", true); valid = false; } else setError("rName", false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("rEmail", true); valid = false; } else setError("rEmail", false);
    if (!chosen || chosen < today) { setError("rDate", true); valid = false; } else setError("rDate", false);
    if (!time) { setError("rTime", true); valid = false; } else setError("rTime", false);
    if (!guests) { setError("rGuests", true); valid = false; } else setError("rGuests", false);

    if (!valid) {
      status.textContent = "Please fix the highlighted fields.";
      status.className = "form-status err";
      return;
    }

    try {
      var bookings = JSON.parse(localStorage.getItem("of_reservations") || "[]");
      bookings.push({
        name: name, email: email, date: date, time: time,
        guests: guests, notes: form.notes.value.trim(),
        requestedAt: new Date().toISOString()
      });
      localStorage.setItem("of_reservations", JSON.stringify(bookings));
      status.textContent = "Table requested for " + guests + " on " + date + " at " + time + " (demo — saved in this browser only). We'll confirm by email.";
      status.className = "form-status ok";
      form.reset();
    } catch (err) {
      status.textContent = "Could not save your booking. Please try again.";
      status.className = "form-status err";
    }
  });
})();