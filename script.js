const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

/* EDIT YOUR CONTENT HERE */
const TRAITORS_DATE = new Date('2027-03-13T10:00:00');

const past = [
  { n: 'Brain Buzz', i: '🧠', t: 'Quiz Battle', d: 'A fast-paced contest that tested speed, logic and teamwork.' },
  { n: 'Triwizard Tournament', i: '🪄', t: 'Magical Challenge', d: 'Teams battled through three thrilling tasks to claim the cup.' },
  { n: 'Bol Bhai Bol', i: '🎤', t: 'Speaking Arena', d: 'An open stage for students to speak, debate and own the mic.' },
  { n: 'Spotlight', i: '✨', t: 'Mr. & Ms. Professional Persona', d: 'Round 1 Suit Up & Speak, Round 2 Breaking News, Round 3 Mystery Round.' }
];

const frames = [
  ...Array.from({ length: 13 }, (_, i) => `p-${i + 1}.jpg`),
  'spotlight-01.jpg', 'spotlight-09.jpg', 'spotlight-04.jpg',
  'spotlight-07.jpg', 'spotlight-10.jpg', 'spotlight-12.jpg', 'spotlight-14.jpg'
];

/* PSC LEADERSHIP TEAM — image names match your images folder */
const team = [
  {
    r: 'President', n: 'Jaishnavi Pandey',
    p: 'images/president-av.jpg', a: 'images/president-av.jpg',
    q: 'Leading PSC with vision, confidence and dedication.',
    b: 'As President, I aim to create an environment where every member gets the opportunity to speak, lead, learn and grow. Together, we will make PSC a platform for excellence.',
    photoSize: '72% auto', photoPosition: 'center center'
  },
  {
    r: 'Vice President', n: 'Ayush Shukla',
    p: 'images/vice-president-av.jpg', a: 'images/vice-president-av.jpg',
    q: 'Supporting ideas, empowering people and building leaders.',
    b: 'As Vice President, I believe in teamwork, innovation and execution. My goal is to support every initiative and help PSC members discover their full potential.',
    photoSize: 'cover', photoPosition: 'center 20%'
  },
  {
    r: 'Secretary', n: 'Rupal Verma',
    p: 'images/secretary-av.jpg', a: 'images/secretary-av.jpg',
    q: 'Turning plans into action with precision and responsibility.',
    b: 'As Secretary, I aim to maintain coordination, discipline and transparency while ensuring that every PSC initiative runs smoothly and professionally.',
    photoSize: 'cover', photoPosition: 'center 20%'
  }
];

/* LOADER */
addEventListener('load', () => setTimeout(() => $('#loader').classList.add('off'), 1300));

/* CURSOR GLOW */
addEventListener('mousemove', e => {
  const glow = $('#glow');
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

/* SCROLL EFFECTS */
addEventListener('scroll', () => {
  const h = document.documentElement;
  const maxScroll = h.scrollHeight - h.clientHeight;
  $('#progress').style.width = (maxScroll > 0 ? h.scrollTop / maxScroll * 100 : 0) + '%';
  $('#nav').classList.toggle('sc', h.scrollTop > 60);
  $('#top').classList.toggle('on', h.scrollTop > 600);
});
$('#top').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

/* MOBILE MENU */
$('#burger').onclick = () => $('#menu').classList.toggle('open');
$$('#menu a').forEach(a => a.onclick = () => $('#menu').classList.remove('open'));

/* TYPING ANIMATION */
const words = ['speak with confidence.', 'dress for success.', 'think like leaders.', 'own every stage.'];
let w = 0, c = 0, del = false;
(function type() {
  const word = words[w];
  $('#typed').textContent = word.slice(0, c);
  c += del ? -1 : 1;
  if (!del && c > word.length) { del = true; return setTimeout(type, 1400); }
  if (del && c < 0) { del = false; w = (w + 1) % words.length; }
  setTimeout(type, del ? 40 : 80);
})();

/* MOVING EVENT MARQUEE — includes SPOTLIGHT and loops continuously */
const marqueeText = 'BRAIN BUZZ  ✦  TRIWIZARD TOURNAMENT  ✦  BOL BHAI BOL  ✦  SPOTLIGHT  ✦  THE TRAITORS  ✦  ';
$('#eventMarquee').textContent = marqueeText + marqueeText + marqueeText;

/* PAST EVENTS */
$('#evgrid').innerHTML = past.map(e => `
  <div class="ev reveal"><div>
    <div class="fr"><span>${e.i}</span><h4>${e.n}</h4><small>${e.t}</small></div>
    <div class="bk">${e.d}</div>
  </div></div>
`).join('');
$$('.ev').forEach(el => el.onclick = () => el.classList.toggle('f'));

/* TRAITORS COUNTDOWN */
function updateCountdown() {
  const seconds = Math.max(0, (TRAITORS_DATE - new Date()) / 1000 | 0);
  const values = [seconds / 86400 | 0, seconds % 86400 / 3600 | 0, seconds % 3600 / 60 | 0, seconds % 60];
  $$('#cd b').forEach((b, i) => b.textContent = String(values[i]).padStart(2, '0'));
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* TRAITOR REVEAL */
$('#rev').onclick = () => {
  const output = $('#who');
  const chars = '█▓▒░#@$%&?';
  let count = 0;
  const timer = setInterval(() => {
    output.textContent = Array.from({ length: 14 }, () => chars[Math.random() * chars.length | 0]).join('');
    if (++count > 20) {
      clearInterval(timer);
      output.textContent = ['Trust no one.', 'It could be YOU.', 'Look behind you...', 'Nobody is safe.'][Math.random() * 4 | 0];
    }
  }, 60);
};

/* FRAMEBOOK */
let currentFrame = 0;
const figures = () => [...$$('#fb figure')];
function openLightbox(index) {
  const list = figures();
  if (!list.length) return;
  currentFrame = (index + list.length) % list.length;
  const image = $('#lb img');
  image.style.animation = 'none';
  image.offsetWidth;
  image.style.animation = '';
  image.src = list[currentFrame].querySelector('img').src;
  $('#cap').textContent = `FRAME ${currentFrame + 1} / ${list.length}`;
  $('#lb').classList.add('on');
}
let framebookOpen = false;
$('#fbBtn').onclick = () => {
  framebookOpen = !framebookOpen;
  const fb = $('#fb');
  if (framebookOpen && !fb.children.length) {
    fb.innerHTML = frames.map((file, i) => `
      <figure style="--r:${(Math.random() * 8 - 4).toFixed(1)}deg;--d:${i * .12}s">
        <img src="images/${file}" alt="PSC moment" onerror="this.parentNode.remove()">
        <figcaption>PSC Moments</figcaption>
      </figure>
    `).join('');
    fb.onclick = e => {
      const figure = e.target.closest('figure');
      if (figure) openLightbox(figures().indexOf(figure));
    };
  }
  fb.classList.toggle('show', framebookOpen);
  $('#fbBtn').textContent = framebookOpen ? 'Close the Framebook ✕' : 'Open the Framebook 📸';
  if (framebookOpen) fb.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
$('#pv').onclick = e => { e.stopPropagation(); openLightbox(currentFrame - 1); };
$('#nx').onclick = e => { e.stopPropagation(); openLightbox(currentFrame + 1); };
$('#lb').onclick = () => $('#lb').classList.remove('on');

/* TEAM CARDS */
$('#teamGrid').innerHTML = team.map((member, index) => `
  <div class="mem reveal" data-i="${index}">
    <div class="av" style="--p:url('${member.a}')"></div>
    <h4>${member.n}</h4><p>${member.r}</p><em>View profile →</em>
  </div>
`).join('');

/* TEAM PROFILE POPUP */
function closeProfile() {
  $('#pf').classList.remove('on');
  $('#pf').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
$$('.mem').forEach(card => {
  card.onclick = () => {
    const member = team[Number(card.dataset.i)];
    const popupCard = $('.pfc');
    popupCard.style.setProperty('--p', `url("${member.p}")`);
    popupCard.style.setProperty('--photo-size', member.photoSize || 'cover');
    popupCard.style.setProperty('--photo-position', member.photoPosition || 'center 20%');
    $('.pft small').textContent = member.r + ' · PSC';
    $('.pft h3').textContent = member.n;
    $('.pft q').textContent = member.q;
    $('.pft p').textContent = member.b;
    $('#pf').classList.add('on');
    $('#pf').setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
});
$('#pfx').onclick = closeProfile;
$('#pf').onclick = e => { if (e.target.id === 'pf') closeProfile(); };

/* KEYBOARD CONTROLS */
addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    $('#lb').classList.remove('on');
    closeProfile();
  }
  if ($('#lb').classList.contains('on')) {
    if (e.key === 'ArrowRight') openLightbox(currentFrame + 1);
    if (e.key === 'ArrowLeft') openLightbox(currentFrame - 1);
  }
});

/* REVEAL ANIMATION — observe new event cards too */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .15 });
function observeRevealElements() { $$('.reveal:not(.in)').forEach(el => revealObserver.observe(el)); }
observeRevealElements();

/* COUNTER ANIMATION — preserves the + suffix for 7+ and 100+ */
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const element = entry.target;
    const target = Number(element.dataset.n);
    const suffix = element.dataset.suffix || '';
    let value = 0;
    const timer = setInterval(() => {
      value += Math.max(1, target / 50);
      if (value >= target) { value = target; clearInterval(timer); }
      element.textContent = Math.round(value) + suffix;
    }, 30);
    counterObserver.unobserve(element);
  });
});
$$('[data-n]').forEach(el => counterObserver.observe(el));

/* CARD TILT */
$$('.card').forEach(card => {
  card.onmousemove = e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - .5;
    const y = (e.clientY - rect.top) / rect.height - .5;
    card.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  };
  card.onmouseleave = () => card.style.transform = '';
});

/* GOOGLE SHEETS CONNECTION
   Paste your deployed Apps Script Web App URL below.
   Keep the URL ending in /exec.
*/
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyGYllqmyneXqk4WaZ3P3eAIx3PBTYGDFyoKCvGEoBUCjh3R-4dDO0H3CYAmB2ogdsl/exec';

/* JOIN FORM VALIDATION + GOOGLE SHEETS SUBMISSION */

/* JOIN FORM VALIDATION + GOOGLE SHEETS SUBMISSION */

$('#form').onsubmit = async e => {
  e.preventDefault();

  const form = e.target;
  const submitButton = form.querySelector('button[type="submit"]');
  const message = $('#msg');

  const departments = [
    ...form.querySelectorAll('input[name="departments"]:checked')
  ].map(input => input.value);

  const application = {
    fullName: form.elements.n.value.trim(),
    phone: form.elements.phone.value.trim(),
    email: form.elements.e.value.trim(),
    enrollment: form.elements.en.value.trim().toUpperCase(),
    college: form.elements.college.value,
    branch: form.elements.b.value.trim(),
    section: form.elements.section.value.trim(),
    departments: departments,
    reason: form.elements.m.value.trim()
  };

  const checks = [
    [application.fullName.length > 2, form.elements.n],
    [/^\d{10}$/.test(application.phone), form.elements.phone],
    [/^\S+@\S+\.\S+$/.test(application.email), form.elements.e],
    [/^[A-Za-z0-9]{6,15}$/.test(application.enrollment), form.elements.en],
    [application.college !== '', form.elements.college],
    [application.branch.length > 1, form.elements.b],
    [application.section.length > 0, form.elements.section],
    [departments.length > 0, form.querySelector('.department-box')],
    [application.reason.length > 2, form.elements.m]
  ];

  let valid = true;

  checks.forEach(([good, element]) => {
    element.classList.toggle('bad', !good);
    if (!good) valid = false;
  });

  if (!valid) {
    message.textContent =
      'Please complete all fields correctly and select at least one department.';
    return;
  }

  if (!GOOGLE_SCRIPT_URL.startsWith(
    'https://script.google.com/macros/s/'
  ) || !GOOGLE_SCRIPT_URL.endsWith('/exec')) {
    message.textContent = 'Google Sheets connection needs configuration.';
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = 'Submitting...';
  message.textContent = 'Sending your application...';

  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify(application)
    });

    message.textContent =
      'Thank you, ' + application.fullName +
      '! Your application request has been sent.';

    form.reset();

    checks.forEach(([, element]) => {
      element.classList.remove('bad');
    });

  } catch (error) {
    console.error('PSC application submission failed:', error);
    message.textContent =
      'Unable to send your application. Please try again.';
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Submit Application';
  }
};


/* Run reveal observer after dynamically creating event/team cards */
observeRevealElements();