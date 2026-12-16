
import {groups,weights,bodyweight,days} from './data.js';
import './style.css';

const all = [...weights,...bodyweight];

const KEY = 'fitforge_completed_v2';

let completed = {};

try {
  completed = JSON.parse(localStorage.getItem(KEY) || '{}') || {};
} catch {
  completed = {};
}

let activePage = 'home';
let currentExercise = null;

const app = document.querySelector('#app');

const save = () => {
  localStorage.setItem(KEY,JSON.stringify(completed));
};

const muscle = id => groups.find(g => g.id === id);

const findExercise = id => all.find(e => e.id === id);

function renderShell() {
  app.innerHTML = `
    <div class="app">

      <header class="header">
        <div>
          <small>TRAIN SMART · BUILD STRONG</small>
          <h1>Fit<span>Forge</span></h1>
        </div>
        <div class="logo">FF</div>
      </header>

      <main id="content"></main>

      <nav class="navigation">
        <button data-page="home">⌂<small>خانه</small></button>
        <button data-page="plan">▦<small>برنامه</small></button>
        <button data-page="stats">▥<small>آمار</small></button>
        <button data-page="settings">⚙<small>تنظیمات</small></button>
      </nav>

    </div>
  `;

  render();
}

function render() {
  document.querySelectorAll('[data-page]').forEach(button => {
    button.classList.toggle(
      'active',
      button.dataset.page === activePage
    );
  });

  const content = document.querySelector('#content');

  if(activePage === 'home') renderHome(content);
  if(activePage === 'plan') renderPlan(content);
  if(activePage === 'stats') renderStats(content);
  if(activePage === 'settings') renderSettings(content);
}

function renderHome(el) {
  el.innerHTML = `
    <section class="hero">
      <span class="badge">برنامه هفتگی</span>
      <h2>بدنی قوی‌تر<br>و متناسب‌تر بساز.</h2>
      <p>۷ گروه عضلانی · ۶ جلسه اصلی · ۱ روز تکمیلی</p>
      <button class="primary" data-go="plan">
        مشاهده برنامه ←
      </button>
    </section>

    <div class="heading">
      <h3>برنامه هفت روز هفته</h3>
    </div>

    <div class="days-grid">
      ${days.map((d,i)=>`
        <button class="day-card" data-day="${i}">
          <small>${d.name}</small>
          <b>${d.type}</b>
          <span>${d.ids.length} حرکت</span>
        </button>
      `).join('')}
    </div>

    <div class="heading">
      <h3>گروه‌های عضلانی</h3>
    </div>

    <div class="muscle-grid">
      ${groups.map(g=>`
        <div class="muscle-card">
          <span>${g.icon}</span>
          <b>${g.fa}</b>
          <small>${g.en}</small>
        </div>
      `).join('')}
    </div>
  `;
}

function renderPlan(el) {
  el.innerHTML = `
    <div class="heading">
      <h2>برنامه تمرینی</h2>
      <span>WEEKLY PLAN</span>
    </div>

    ${days.map((d,i)=>`
      <button class="day-row" data-day="${i}">
        <span class="day-number">${i+1}</span>
        <span class="day-description">
          <b>${d.name} — ${d.type}</b>
          <small>
            ${d.kind === 'weight'
              ? 'دمبل و هالتر EZ'
              : d.kind === 'body'
              ? 'کالیستنیکس بدون تجهیزات'
              : 'حرکات تکمیلی'}
            · ${d.ids.length} حرکت
          </small>
        </span>
        <span>←</span>
      </button>
    `).join('')}

    <p class="note">
      روز هفتم برای حرکات باقی‌مانده در نظر گرفته شده است.
      این روز اختیاری است.
    </p>
  `;
}

function renderDay(index) {
  const day = days[index];

  const exercises = day.ids
    .map(findExercise)
    .filter(Boolean);

  document.querySelector('#content').innerHTML = `
    <button class="back" data-back>← بازگشت</button>

    <div class="heading">
      <div>
        <small>${day.name}</small>
        <h2>${day.type}</h2>
      </div>
      <span>${exercises.length} حرکت</span>
    </div>

    ${exercises.map(e=>`
      <button class="exercise-row" data-exercise="${e.id}">
        <span class="exercise-icon">${muscle(e.group).icon}</span>
        <span class="exercise-info">
          <b>${e.fa}</b>
          <small class="english">${e.en}</small>
          <small>${e.target}</small>
        </span>
        <span class="done">
          ${completed[e.id] ? '✓' : '○'}
        </span>
      </button>
    `).join('')}

    <div class="note">
      <b>راهنمای تمرین</b>
      <p>
        برای شروع ۲ تا ۳ ست انجام بده.
        معمولاً ۱ تا ۳ تکرار ذخیره داشته باش.
        همه ست‌ها را تا ناتوانی کامل اجرا نکن.
      </p>
    </div>
  `;
}

function renderExercise(id) {
  const e = findExercise(id);

  if(!e) return;

  currentExercise = id;

  document.querySelector('#content').innerHTML = `
    <button class="back" data-back>← بازگشت</button>

    <section class="exercise-detail">
      <div class="detail-icon">${muscle(e.group).icon}</div>

      <span class="badge">${muscle(e.group).fa}</span>

      <h2>${e.fa}</h2>
      <h3 class="english">${e.en}</h3>
    </section>

    <div class="detail-grid">

      <div>
        <small>عضله هدف</small>
        <b>${e.target}</b>
      </div>

      <div>
        <small>سطح</small>
        <b>${e.level}</b>
      </div>

      <div>
        <small>تجهیزات</small>
        <b>${e.equipment}</b>
      </div>

      <div>
        <small>ست پیشنهادی</small>
        <b>۳ ست</b>
      </div>

      <div>
        <small>تکرار پیشنهادی</small>
        <b>۸ تا ۱۲</b>
      </div>

    </div>

    <div class="note">
      <b>نکته اجرای حرکت</b>
      <p>
        حرکت را با کنترل کامل اجرا کن.
        از تاب دادن بدن و ایجاد فشار دردناک روی مفاصل
        خودداری کن.
      </p>
    </div>

    <button class="primary full" id="complete">
      ${completed[id] ? 'لغو ثبت حرکت' : 'ثبت انجام حرکت'}
    </button>
  `;
}

function renderStats(el) {
  const count = Object.values(completed).filter(Boolean).length;

  el.innerHTML = `
    <div class="heading">
      <h2>آمار تمرین</h2>
    </div>

    <section class="stat-card">
      <strong>${count}</strong>
      <p>حرکت تکمیل شده</p>
      <div class="progress">
        <div style="width:${Math.min(100,count/all.length*100)}%"></div>
      </div>
      <small>از ${all.length} حرکت</small>
    </section>

    <div class="heading">
      <h3>پیشرفت گروه‌های عضلانی</h3>
    </div>

    ${groups.map(g=>{
      const list = all.filter(e=>e.group===g.id);
      const n = list.filter(e=>completed[e.id]).length;

      return `
        <div class="progress-row">
          <span>${g.fa}</span>
          <div class="progress">
            <div style="width:${n/list.length*100}%"></div>
          </div>
          <small>${n}/${list.length}</small>
        </div>
      `;
    }).join('')}
  `;
}

function renderSettings(el) {
  el.innerHTML = `
    <div class="heading">
      <h2>تنظیمات</h2>
    </div>

    <div class="setting-card">
      <b>FitForge</b>
      <small>نسخه 1.1.0</small>
    </div>

    <div class="setting-card">
      <b>ذخیره اطلاعات</b>
      <small>اطلاعات تمرین روی دستگاه ذخیره می‌شود.</small>
    </div>

    <button class="danger" id="reset">
      پاک کردن سوابق تمرین
    </button>
  `;
}

document.addEventListener('click',event=>{
  const button = event.target.closest('button');

  if(!button) return;

  if(button.dataset.page) {
    activePage = button.dataset.page;
    render();
    return;
  }

  if(button.dataset.go) {
    activePage = button.dataset.go;
    render();
    return;
  }

  if(button.dataset.day !== undefined) {
    renderDay(Number(button.dataset.day));
    return;
  }

  if(button.dataset.exercise) {
    renderExercise(button.dataset.exercise);
    return;
  }

  if(button.hasAttribute('data-back')) {
    activePage = 'plan';
    render();
    return;
  }

  if(button.id === 'complete') {
    completed[currentExercise] = !completed[currentExercise];
    save();
    renderExercise(currentExercise);
    return;
  }

  if(button.id === 'reset') {
    if(confirm('تمام سوابق تمرین پاک شود؟')) {
      completed = {};
      save();
      render();
    }
  }
});

renderShell();
