(function(){
  const form = document.getElementById('booking-details-form');
  const buttonContainer = document.getElementById('paypal-button-container');
  const confirmation = document.getElementById('booking-confirmation-message');
  if (!form || !buttonContainer || !confirmation) return;

  const formFields = {
    name: form.querySelector('[name="booker-name"]'),
    email: form.querySelector('[name="booker-email"]'),
    phone: form.querySelector('[name="booker-phone"]'),
    artist: form.querySelector('[name="preferred-artist"]'),
    date: form.querySelector('[name="preferred-date"]'),
    notes: form.querySelector('[name="notes"]')
  };
  const summary = document.getElementById('booking-summary');

  form.addEventListener('submit', function(event) {
    event.preventDefault();
    let errorMessage = '';
    const values = {
      name: formFields.name.value.trim(),
      email: formFields.email.value.trim(),
      phone: formFields.phone.value.trim(),
      artist: formFields.artist.value.trim(),
      date: formFields.date.value.trim(),
      notes: formFields.notes.value.trim()
    };

    if (!values.name) {
      errorMessage = 'Please provide your name.';
    } else if (!values.email) {
      errorMessage = 'Please provide your email address.';
    } else if (!values.phone) {
      errorMessage = 'Please provide your phone number.';
    } else if (!values.artist) {
      errorMessage = 'Please choose a preferred artist.';
    } else if (!values.date) {
      errorMessage = 'Please select your preferred appointment date.';
    }

    if (errorMessage) {
      confirmation.textContent = errorMessage;
      confirmation.className = 'booking-feedback booking-error';
      if (summary) summary.textContent = '';
      return;
    }

    confirmation.textContent = 'Booking details saved. Complete your deposit payment below.';
    confirmation.className = 'booking-feedback booking-success';

    if (summary) {
      summary.innerHTML = '<strong>Booking summary</strong>' +
        '<p><strong>Name:</strong> ' + values.name + '</p>' +
        '<p><strong>Email:</strong> ' + values.email + '</p>' +
        '<p><strong>Phone:</strong> ' + values.phone + '</p>' +
        '<p><strong>Artist:</strong> ' + values.artist + '</p>' +
        '<p><strong>Date:</strong> ' + values.date + '</p>' +
        (values.notes ? '<p><strong>Notes:</strong> ' + values.notes + '</p>' : '');
    }

    buttonContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  form.addEventListener('reset', function() {
    confirmation.textContent = '';
    confirmation.className = 'booking-feedback';
    if (summary) summary.textContent = '';
  });
})();
