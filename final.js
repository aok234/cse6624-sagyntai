// ---------- Cinema spotlight ----------
const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function moveLight(event) {
  if (event.pointerType !== 'mouse') return; // ignore touch and pen
  root.style.setProperty('--x', event.clientX + 'px');
  root.style.setProperty('--y', event.clientY + 'px');
}

if (!reduceMotion.matches) {
  root.classList.add('spotlight');
  window.addEventListener('pointermove', moveLight);
}

//  Saved messages (localStorage) 
const KEY = 'sentMessages';

function loadMessages() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } 
  catch {
    return [];
  }
}

function saveMessages(messages) {
  try {
    localStorage.setItem(KEY, JSON.stringify(messages));
    return true;
  } 
  catch {
    return false; // storage is full
  }
}


// Movie picks (shared by home, contact and messages pages)
const PICKS_KEY = 'moviePicks';

function loadPicks() {
  try {
    return JSON.parse(localStorage.getItem(PICKS_KEY)) || {};
  } 
  catch {
    return {};
  }
}

function savePicks(picks) {
  try { localStorage.setItem(PICKS_KEY, JSON.stringify(picks)); } catch { /* storage blocked */ }
}

function describePicks(picks) {
  if (!picks || (!picks.first && !picks.second)) return 'No movies picked';
  return `1st movie: ${picks.first || 'not chosen'} | 2nd movie: ${picks.second || 'not chosen'}`;
}

function renderPickSummary() {
  const el = document.getElementById('pick-summary');
  if (!el) return;
  const picks = loadPicks();
  el.textContent = describePicks(picks);
  if (el.dataset.link && !(picks.first && picks.second)) {
    el.append(' ');
    const link = document.createElement('a');
    link.href = el.dataset.link;
    link.textContent = 'Choose your movies';
    el.append(link);
  }
}

// contact.html: validate, then save a new message
const form = document.getElementById('contact-form');
if (form) {
  const rules = {
    name: v => (v.length < 2 ? 'Please enter your name (at least 2 characters).' : ''),
    email: v => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Please enter a valid email, like name@example.com.'),
    message: v => (v.length < 10 ? 'Please write at least 10 characters.' : '')
  };

  function showError(field, text) {
    const input = form.elements[field];
    document.getElementById(`${field}-error`).textContent = text;
    input.setAttribute('aria-invalid', text ? 'true' : 'false');
    input.classList.toggle('invalid', Boolean(text));
  }

  // clear an error as soon as the person fixes the field
  Object.keys(rules).forEach(field => {
    form.elements[field].addEventListener('input', () => {
      if (form.elements[field].getAttribute('aria-invalid') === 'true') {
        showError(field, rules[field](form.elements[field].value.trim()));
      }
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const status = document.getElementById('form-status');
    status.textContent = '';

    let firstBad = null;
    Object.keys(rules).forEach(field => {
      const msg = rules[field](form.elements[field].value.trim());
      showError(field, msg);
      if (msg && !firstBad) firstBad = form.elements[field];
    });
    if (firstBad) {
      firstBad.focus(); // move the keyboard to the first problem
      return;
    }

    const messages = loadMessages();
    messages.push({
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim(),
      date: new Date().toLocaleString(),
      picks: loadPicks()
    });

    if (!saveMessages(messages)) {
      // keep what the person typed so they can copy it
      status.textContent = 'Sorry, your browser blocked saving, so this message was not stored.';
      return;
    }

    status.append(`Thanks, ${form.name.value.trim()}! Your message was saved. `);
    const link = document.createElement('a');
    link.href = 'messages.html';
    link.textContent = 'See all messages';
    status.append(link);
    form.reset();
  });
}

// messages.html: show saved messages
const list = document.getElementById('message-list');
if (list) {
  const count = document.getElementById('message-count');

  function render() {
    const messages = loadMessages();
    list.innerHTML = '';
    count.textContent = messages.length ? `(${messages.length})` : '';

    if (messages.length === 0) {
      const empty = document.createElement('li');
      empty.textContent = 'No messages yet.';
      list.appendChild(empty);
      return;
    }

    messages.forEach((m, index) => {
      const li = document.createElement('li');

      const head = document.createElement('strong');
      head.textContent = `${m.name} (${m.email})`;

      const date = document.createElement('small');
      date.textContent = m.date;

      const movies = document.createElement('p');
      movies.className = 'message-movies';
      movies.textContent = describePicks(m.picks);

      const text = document.createElement('p');
      text.textContent = m.message; // textContent keeps typed HTML harmless

      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'delete-btn';
      del.textContent = 'Delete';
      del.addEventListener('click', () => {
        const all = loadMessages();
        all.splice(index, 1);
        saveMessages(all);
        render();
      });

      li.append(head, date, movies, text, del);
      list.appendChild(li);
    });
  }

  document.getElementById('clear-messages').addEventListener('click', () => {
    try { localStorage.removeItem(KEY); } catch { /* storage unavailable */ }
    render();
  });

  render();
}

//Burger menu (side drawer) 
(function () {
  const burger = document.getElementById('burger');
  const menu = document.getElementById('side-menu');
  const overlay = document.getElementById('overlay');
  const closeBtn = document.getElementById('close-menu');
  if (!burger || !menu || !overlay) return;

  function openMenu() {
    menu.classList.add('open');
    overlay.hidden = false;
    burger.setAttribute('aria-expanded', 'true');
    closeBtn.focus();
  }

  function closeMenu() {
    menu.classList.remove('open');
    overlay.hidden = true;
    burger.setAttribute('aria-expanded', 'false');
    burger.focus();
  }

  burger.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu); // click outside the drawer
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) closeMenu();
  });
})();

// Pick tiles: one pick per list, keyboard friendly 
document.querySelectorAll('.picks').forEach(pickList => {
  const items = pickList.querySelectorAll('li');

  items.forEach(li => {
    li.tabIndex = 0;                      // reachable with Tab
    li.setAttribute('role', 'button');
    li.setAttribute('aria-pressed', 'false');
  });

  function toggle(li) {
    const wasPicked = li.classList.contains('picked');
    items.forEach(x => {
      x.classList.remove('picked');
      x.setAttribute('aria-pressed', 'false');
    });
    if (!wasPicked) {
      li.classList.add('picked');
      li.setAttribute('aria-pressed', 'true');
    }
    // only the two movie lists (data-pick) are remembered
    if (pickList.dataset.pick) {
      const picks = loadPicks();
      picks[pickList.dataset.pick] = wasPicked ? '' : li.textContent.trim();
      savePicks(picks);
      renderPickSummary();
    }
  }

  // restore an earlier choice after a refresh or when coming back
  if (pickList.dataset.pick) {
    const saved = loadPicks()[pickList.dataset.pick];
    items.forEach(li => {
      if (saved && li.textContent.trim() === saved) {
        li.classList.add('picked');
        li.setAttribute('aria-pressed', 'true');
      }
    });
  }

  pickList.addEventListener('click', e => {
    const li = e.target.closest('li');
    if (li) toggle(li);
  });

  pickList.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const li = e.target.closest('li');
    if (!li) return;
    e.preventDefault(); // stop Space from scrolling the page
    toggle(li);
  });
});

renderPickSummary();