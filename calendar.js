const monthNames = ['April', 'May', 'June', 'July', 'August'];
const year = 2027;
let monthIndex = 1;
let selectedDate = null;
const label = document.getElementById('month-label');
const grid = document.getElementById('calendar-grid');
const title = document.getElementById('selection-title');
const copy = document.getElementById('selection-copy');
const email = document.getElementById('email-link');

function renderCalendar() {
  const month = monthIndex + 3;
  label.textContent = monthNames[monthIndex] + ' ' + year;
  grid.innerHTML = '';
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  for (let i = 0; i < offset; i++) {
    const blank = document.createElement('span');
    blank.className = 'calendar-empty';
    blank.setAttribute('aria-hidden', 'true');
    grid.append(blank);
  }
  for (let day = 1; day <= days; day++) {
    const button = document.createElement('button');
    const date = new Date(year, month, day);
    const dateString = date.toISOString().slice(0, 10);
    button.type = 'button';
    button.className = 'date-cell' + (selectedDate === dateString ? ' selected' : '');
    button.textContent = String(day);
    button.setAttribute('aria-label', date.toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'}));
    if (selectedDate === dateString) button.setAttribute('aria-pressed', 'true');
    button.addEventListener('click', () => selectDate(date));
    grid.append(button);
  }
}

function selectDate(date) {
  selectedDate = date.toISOString().slice(0, 10);
  const friendly = date.toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'});
  title.textContent = friendly;
  copy.textContent = 'This is your preferred start date for an inquiry. A departure is not confirmed until arrangements are agreed.';
  email.href = 'mailto:rachelbowden33@gmail.com?subject=' + encodeURIComponent('Yellowstone English Immersion inquiry — ' + friendly);
  email.innerHTML = 'Ask about ' + friendly + ' <span aria-hidden="true">→</span>';
  renderCalendar();
}

document.getElementById('prev-month').addEventListener('click', () => {
  monthIndex = (monthIndex + monthNames.length - 1) % monthNames.length;
  renderCalendar();
});
document.getElementById('next-month').addEventListener('click', () => {
  monthIndex = (monthIndex + 1) % monthNames.length;
  renderCalendar();
});
renderCalendar();
