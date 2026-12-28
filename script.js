const KEY = 'pulse-records';
const form = document.querySelector('#record-form');
const dialog = document.querySelector('#record-dialog');
const tbody = document.querySelector('#records tbody');
const emptyRow = tbody.querySelector('.empty');
const chart = document.querySelector('.chart');
const chartList = document.querySelector('.chart-data');
const chartEmpty = document.querySelector('#trends .empty');

const METRICS = [
  { key: 'sleep', unit: 'hrs', decimals: 1 },
  { key: 'heart-rate', unit: 'bpm', decimals: 0 },
  { key: 'steps', unit: 'steps', decimals: 0 },
  { key: 'activity', unit: 'min', decimals: 0 },
];

function loadRecords() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

let records = loadRecords();

const format = (number, decimals = 1) =>
  number.toLocaleString('en-US', { maximumFractionDigits: decimals });

const formatDate = (date, options) =>
  new Date(`${date}T00:00`).toLocaleDateString('en-US', options);

function renderCards(recent) {
  for (const { key, decimals } of METRICS) {
    const total = recent.reduce((sum, record) => sum + record[key], 0);
    document.querySelector(`[data-metric="${key}"] .value`).textContent =
      recent.length ? format(total / recent.length, decimals) : '–';
  }
}

function renderTable() {
  tbody.replaceChildren();
  if (!records.length) {
    tbody.append(emptyRow);
    return;
  }
  for (const record of [...records].reverse()) {
    const row = tbody.insertRow();
    row.insertCell().textContent = formatDate(record.date, { month: 'short', day: 'numeric', year: 'numeric' });
    for (const { key, unit, decimals } of METRICS) {
      row.insertCell().textContent = `${format(record[key], decimals)} ${unit}`;
    }
  }
}

function renderChart(recent) {
  chartEmpty.hidden = recent.length > 0;
  chartList.replaceChildren();

  // x and y are in a 700 x 220 drawing area; y covers 0 to 24 hours at most
  const max = Math.max(10, ...recent.map((r) => r.sleep));
  const points = recent.map((record, i) => ({
    x: recent.length === 1 ? 350 : 10 + (i * 680) / (recent.length - 1),
    y: 210 - (record.sleep / max) * 200,
  }));

  chart.innerHTML = recent.length
    ? `<svg viewBox="0 0 700 220" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true">
        <polyline points="${points.map((p) => `${p.x},${p.y}`).join(' ')}" fill="none" stroke="#6455a8" stroke-width="3" />
        ${points.map((p) => `<path d="M${p.x} ${p.y}h0" stroke="#6455a8" stroke-width="10" stroke-linecap="round" vector-effect="non-scaling-stroke" />`).join('')}
      </svg>`
    : '';

  for (const record of recent) {
    const item = document.createElement('li');
    item.textContent = `${formatDate(record.date, { month: 'short', day: 'numeric' })}: ${format(record.sleep)} hrs`;
    chartList.append(item);
  }
}

function render() {
  const recent = records.slice(-7); // the 7 latest dates
  renderCards(recent);
  renderChart(recent);
  renderTable();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const record = { date: data.get('date') };
  for (const { key } of METRICS) record[key] = Number(data.get(key));

  // One record per date: saving the same date again replaces it
  records = records.filter((r) => r.date !== record.date);
  records.push(record);
  records.sort((a, b) => a.date.localeCompare(b.date));

  try {
    localStorage.setItem(KEY, JSON.stringify(records));
  } catch {
    alert('Your browser could not save this record. It will be lost on refresh.');
  }

  form.reset();
  dialog.hidePopover();
  render();
});

// Highlight the sidebar link that was clicked
const links = document.querySelectorAll('nav a');
links.forEach((link) =>
  link.addEventListener('click', () => {
    links.forEach((other) => other.removeAttribute('aria-current'));
    link.setAttribute('aria-current', 'page');
  })
);

render();
