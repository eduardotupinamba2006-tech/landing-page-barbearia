document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth' });
  });
});

const form = document.getElementById('booking-form');
const confirmation = document.getElementById('confirmation');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const service = document.getElementById('service').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;

  const formattedDate = new Date(date + 'T00:00:00').toLocaleDateString('pt-BR');
  confirmation.textContent = `✅ ${name}, seu horário para "${service}" foi agendado para ${formattedDate} às ${time}.`;
  form.reset();
});
