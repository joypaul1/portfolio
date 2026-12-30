// Shows why accepting a job needs a row lock. Runs in the browser only.
const runs = {
  locked: {
    a: [['Locks the job row'], ['Job is open, so saves'], ['Gets the job', 'good']],
    b: [['Waits for the row'], ['Reads it: already taken'], ['Is told right away', 'calm']],
    result: 'One job, one technician.',
  },
  unlocked: {
    a: [['Reads: job is open'], ['Saves the job'], ['Thinks the job is theirs', 'bad']],
    b: [['Reads: job is open'], ['Saves over A'], ['Also gets the job', 'bad']],
    result: 'Both were told yes, and A travels for nothing.',
  },
};
const byId = (id) => document.getElementById(id);
const button = byId('run');
const lock = byId('lock');
const pause = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650;
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

function fill(id, steps) {
  const items = steps.map(([text, tone = '']) => {
    const item = document.createElement('li');
    item.textContent = text;
    item.className = `${tone} wait`.trim();
    return item;
  });
  byId(id).replaceChildren(...items);
  return items;
}

async function play() {
  const run = lock.checked ? runs.locked : runs.unlocked;
  button.disabled = lock.disabled = true;
  byId('result').textContent = '';
  const a = fill('lane-a', run.a);
  const b = fill('lane-b', run.b);
  for (let step = 0; step < a.length; step += 1) {
    a[step].classList.remove('wait');
    await wait(pause / 2);
    b[step].classList.remove('wait');
    await wait(pause);
  }
  byId('result').textContent = run.result;
  button.disabled = lock.disabled = false;
}

document.querySelector('.controls').hidden = false;
button.addEventListener('click', play);
lock.addEventListener('change', play);
