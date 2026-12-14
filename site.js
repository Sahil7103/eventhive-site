const dialog = document.querySelector('dialog');
const advance = document.querySelector('#advance');
const statusLine = document.querySelector('#status');
const hint = document.querySelector('#hint');
let step = 0;
let code;

function renderPass() {
  const screens = [
    ['Free student entry', 'This walkthrough uses sample details. No seat will be reserved.', 'Preview registration'],
    ['Sample ticket ' + code, 'In the app, guests show a QR pass and student ID. Switch to the organiser view to check this code.', 'Verify sample ticket'],
    ['Valid sample ticket', 'The organiser checks the event and confirms admission.', 'Confirm demo check-in'],
    ['Checked in', 'This sample pass has been used. Verify it again to see what happens at the gate.', 'Verify again'],
    ['Already checked in', 'The guest count stays at one. Closing this preview resets the walkthrough.', 'Done']
  ];
  const [title, detail, action] = screens[step];
  statusLine.textContent = title;
  hint.textContent = detail;
  advance.textContent = action;
}

for (const event of document.querySelectorAll('[data-code]')) {
  event.addEventListener('click', () => {
    document.querySelector('#cover').src = event.querySelector('img').src;
    document.querySelector('#event-title').textContent = event.querySelector('strong').textContent;
    document.querySelector('#details').textContent = event.querySelector('span').textContent;
    document.querySelector('#venue').textContent = event.querySelector('small').textContent;
    code = 'EH-DEMO' + event.dataset.code;
    step = 0;
    renderPass();
    dialog.showModal();
    dialog.scrollTop = 0;
  });
}
advance.addEventListener('click', () => {
  if (step === 4) return dialog.close();
  step++;
  renderPass();
});
