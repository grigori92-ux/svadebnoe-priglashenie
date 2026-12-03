/* Приглашение: таймер, форма ответа, появление блоков */
(() => {
  'use strict';

  document.documentElement.classList.add('js');

  /* ── Таймер до свадьбы ─────────────────────────────────── */
  const TARGET = new Date('2027-09-12T16:00:00+03:00').getTime();
  const el = {
    d: document.getElementById('cd-d'),
    h: document.getElementById('cd-h'),
    m: document.getElementById('cd-m'),
    s: document.getElementById('cd-s')
  };
  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

  function tick() {
    const left = TARGET - Date.now();
    if (left <= 0) {
      Object.values(el).forEach((n) => { if (n) n.textContent = '00'; });
      const box = document.getElementById('count');
      if (box && !box.dataset.done) {
        box.dataset.done = '1';
        box.insertAdjacentHTML('afterend', '<p class="tiny" style="margin-top:8px">Сегодня тот самый день</p>');
      }
      return;
    }
    const sec = Math.floor(left / 1000);
    if (el.d) el.d.textContent = pad(Math.floor(sec / 86400));
    if (el.h) el.h.textContent = pad(Math.floor(sec % 86400 / 3600));
    if (el.m) el.m.textContent = pad(Math.floor(sec % 3600 / 60));
    if (el.s) el.s.textContent = pad(sec % 60);
  }
  tick();
  setInterval(tick, 1000);

  /* ── Появление при скролле ─────────────────────────────── */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { threshold: .15, rootMargin: '0px 0px -40px' });
  document.querySelectorAll('.reveal').forEach((n) => io.observe(n));

  /* ── Выбор «приду / не приду» ──────────────────────────── */
  const choice = document.getElementById('choiceCome');
  let answer = null;

  if (choice) {
    choice.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        answer = btn.dataset.value;
        choice.querySelectorAll('.chip').forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        const err = document.getElementById('err-come');
        if (err) err.hidden = true;
      });
    });
  }

  /* ── Отправка ответа ───────────────────────────────────── */
  const form = document.getElementById('rsvpForm');
  const thanks = document.getElementById('thanks');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameEl = document.getElementById('fname');
      const name = nameEl.value.trim();
      const nameErr = document.getElementById('err-name');
      const comeErr = document.getElementById('err-come');
      let bad = null;

      if (name.length < 2) {
        nameErr.hidden = false;
        nameEl.setAttribute('aria-invalid', 'true');
        bad = nameEl;
      } else {
        nameErr.hidden = true;
        nameEl.setAttribute('aria-invalid', 'false');
      }

      if (!answer) {
        comeErr.hidden = false;
        bad = bad || document.getElementById('choiceCome');
      }

      if (bad) { bad.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }

      const text = document.getElementById('thanksText');
      if (text) {
        text.textContent = answer === 'yes'
          ? `${name}, спасибо! Ждём вас 12 сентября. Если планы изменятся — просто ответьте снова.`
          : `${name}, спасибо, что дали знать. Будем вспоминать вас добрым словом в этот день.`;
      }

      // демо: ответ хранится в браузере, ничего не отправляется
      try {
        localStorage.setItem('invite_answer', JSON.stringify({
          name, come: answer, plus: document.getElementById('fplus').value.trim(),
          note: document.getElementById('fnote').value.trim(), at: new Date().toISOString()
        }));
      } catch {}

      form.hidden = true;
      thanks.hidden = false;
      thanks.scrollIntoView({ block: 'center', behavior: 'smooth' });
    });
  }

  const again = document.getElementById('againBtn');
  if (again) {
    again.addEventListener('click', () => {
      thanks.hidden = true;
      form.hidden = false;
      form.scrollIntoView({ block: 'center', behavior: 'smooth' });
    });
  }
})();
