const eventId = window.location.pathname.split('/').pop()


console.log('The page loaded with event id', eventId)

const eventDetails = document.getElementById('event-details');

async function loadEvent() {

      if (!eventId) {
        eventDetails.textContent = 'Did not find ID in URL, unlucko?';
        return;

      }

    const response = await fetch(`/api/v1/events/${eventId}`);
    const event = await response.json();

      if (!response.ok) {

        eventDetails.textContent = event.error || 'Event was not found, event? Who What?';
        return;
      }

  eventDetails.innerHTML = `
        <h2>${event.name}</h2>
        <p><strong>Location:</strong> ${event.location}</p>
        <p><strong>Date:</strong> ${event.date}</p>
        <p><strong>Time:</strong> ${event.time}</p>
      `;
}

loadEvent();