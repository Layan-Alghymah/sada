'use strict';

/* ===== HELPERS ===== */
function sentimentLabel(s) {
  return s === 'positive' ? 'إيجابية' : s === 'negative' ? 'سلبية' : 'محايدة';
}
function sentimentBadge(s) {
  return `<span class="badge ${s}">${sentimentLabel(s)}</span>`;
}
function statusBadge(s) {
  const cls = s === 'مفتوحة' ? 'open' : s === 'قيد المعالجة' ? 'processing' : 'closed';
  return `<span class="status-badge ${cls}">${s}</span>`;
}
function priorityBadge(p) {
  const cls = p === 'high' ? 'high' : p === 'medium' ? 'medium' : 'low';
  const label = p === 'high' ? 'عالية' : p === 'medium' ? 'متوسطة' : 'منخفضة';
  return `<span class="priority-badge ${cls}">${label}</span>`;
}
function formatDate(d) {
  const parts = d.split('-');
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

/* ===== NAVIGATION ===== */
const screenTitles = {
  dashboard: 'لوحة التحكم',
  analyze: 'تحليل شكوى',
  inbox: 'سجل الشكاوى',
  reports: 'التقارير'
};

function navigateTo(screen) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(a => a.classList.remove('active'));
  const el = document.getElementById('screen-' + screen);
  if (el) el.classList.add('active');
  document.querySelectorAll(`[data-screen="${screen}"]`).forEach(a => a.classList.add('active'));
  document.getElementById('header-title').textContent = screenTitles[screen] || '';
  if (screen === 'reports') renderReportsScreen();
  if (screen === 'inbox') renderInboxScreen();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('click', function(e) {
  const link = e.target.closest('[data-screen]');
  if (link) {
    e.preventDefault();
    navigateTo(link.dataset.screen);
  }
});

/* ===== HEADER DATE ===== */
function setHeaderDate() {
  const now = new Date();
  const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('header-date').textContent = now.toLocaleDateString('ar-SA', opts);
}

/* ===== DASHBOARD — RECENT TABLE ===== */
function renderRecentTable() {
  const tbody = document.getElementById('recentTableBody');
  const recent = COMPLAINTS.slice(0, 6);
  tbody.innerHTML = recent.map(c => `
    <tr>
      <td><span class="row-id">${c.id}</span></td>
      <td><span class="complaint-excerpt">${c.text}</span></td>
      <td>${sentimentBadge(c.sentiment)}</td>
      <td>${c.topic}</td>
      <td>${formatDate(c.date)}</td>
      <td>${statusBadge(c.status)}</td>
    </tr>
  `).join('');
}

/* ===== SENTIMENT CHART ===== */
let sentimentChartInst = null;
function renderSentimentChart() {
  if (sentimentChartInst) return;
  const ctx = document.getElementById('sentimentChart').getContext('2d');
  sentimentChartInst = new Chart(ctx, {
    type: 'line',
    data: {
      labels: SENTIMENT_TREND.labels,
      datasets: [
        {
          label: 'إيجابية',
          data: SENTIMENT_TREND.positive,
          borderColor: '#38A169',
          backgroundColor: 'rgba(56,161,105,.08)',
          borderWidth: 2.5,
          tension: 0.4,
          fill: true,
          pointRadius: 0,
          pointHoverRadius: 4
        },
        {
          label: 'محايدة',
          data: SENTIMENT_TREND.neutral,
          borderColor: '#A0AEC0',
          backgroundColor: 'rgba(160,174,192,.05)',
          borderWidth: 2,
          tension: 0.4,
          fill: false,
          pointRadius: 0,
          pointHoverRadius: 4
        },
        {
          label: 'سلبية',
          data: SENTIMENT_TREND.negative,
          borderColor: '#E53E3E',
          backgroundColor: 'rgba(229,62,62,.08)',
          borderWidth: 2,
          tension: 0.4,
          fill: false,
          pointRadius: 0,
          pointHoverRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          mode: 'index',
          intersect: false,
          rtl: true,
          titleFont: { family: 'Tajawal' },
          bodyFont: { family: 'Tajawal' }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            font: { family: 'Tajawal', size: 11 },
            color: '#A0AEC0',
            maxTicksLimit: 10
          },
          border: { display: false }
        },
        y: {
          grid: { color: '#EDF2F7', drawBorder: false },
          ticks: {
            font: { family: 'Tajawal', size: 11 },
            color: '#A0AEC0'
          },
          border: { display: false }
        }
      },
      interaction: { mode: 'index', intersect: false }
    }
  });
  sentimentChartInst.canvas.parentNode.style.height = '260px';
}

/* ===== TOPIC DONUT CHART ===== */
let topicChartInst = null;
function renderTopicChart() {
  if (topicChartInst) return;
  const ctx = document.getElementById('topicChart').getContext('2d');
  topicChartInst = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: TOPIC_DISTRIBUTION.labels,
      datasets: [{
        data: TOPIC_DISTRIBUTION.data,
        backgroundColor: ['#004D40','#00695C','#00897B','#26A69A','#4DB6AC','#80CBC4','#B2DFDB'],
        borderWidth: 2,
        borderColor: '#ffffff',
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '60%',
      plugins: {
        legend: {
          position: 'bottom',
          rtl: true,
          labels: {
            font: { family: 'Tajawal', size: 11 },
            color: '#4A5568',
            padding: 10,
            boxWidth: 12,
            boxHeight: 12,
            borderRadius: 3
          }
        },
        tooltip: {
          rtl: true,
          titleFont: { family: 'Tajawal' },
          bodyFont: { family: 'Tajawal' }
        }
      }
    }
  });
}

/* ===== INBOX ===== */
let inboxPage = 1;
const PAGE_SIZE = 10;

function getFilteredComplaints() {
  const search = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
  const sentiment = document.getElementById('filterSentiment')?.value || '';
  const topic = document.getElementById('filterTopic')?.value || '';
  const status = document.getElementById('filterStatus')?.value || '';

  return COMPLAINTS.filter(c => {
    if (sentiment && c.sentiment !== sentiment) return false;
    if (topic && c.topic !== topic) return false;
    if (status && c.status !== status) return false;
    if (search && !c.text.toLowerCase().includes(search) && !c.id.toLowerCase().includes(search)) return false;
    return true;
  });
}

function renderInboxScreen() {
  renderInboxTable();
  const inputs = ['searchInput','filterSentiment','filterTopic','filterStatus'];
  inputs.forEach(id => {
    const el = document.getElementById(id);
    if (el && !el.dataset.bound) {
      el.addEventListener('input', () => { inboxPage = 1; renderInboxTable(); });
      el.addEventListener('change', () => { inboxPage = 1; renderInboxTable(); });
      el.dataset.bound = '1';
    }
  });
}

function renderInboxTable() {
  const filtered = getFilteredComplaints();
  const total = filtered.length;
  const totalPages = Math.ceil(total / PAGE_SIZE);
  const start = (inboxPage - 1) * PAGE_SIZE;
  const slice = filtered.slice(start, start + PAGE_SIZE);

  const tbody = document.getElementById('inboxTableBody');
  if (!tbody) return;
  tbody.innerHTML = slice.map(c => `
    <tr onclick="openModal('${c.id}')">
      <td><span class="row-id">${c.id}</span></td>
      <td><span class="complaint-excerpt">${c.text}</span></td>
      <td>${sentimentBadge(c.sentiment)}</td>
      <td>${c.topic}</td>
      <td>${c.district}</td>
      <td>${formatDate(c.date)}</td>
      <td>${statusBadge(c.status)}</td>
    </tr>
  `).join('');

  renderPagination(total, totalPages);
}

function renderPagination(total, totalPages) {
  const bar = document.getElementById('pagination');
  if (!bar) return;

  let btns = '';
  const range = 2;
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= inboxPage - range && i <= inboxPage + range)) {
      btns += `<button class="page-btn${i === inboxPage ? ' active' : ''}" onclick="goPage(${i})">${i}</button>`;
    } else if (i === inboxPage - range - 1 || i === inboxPage + range + 1) {
      btns += `<button class="page-btn" disabled>…</button>`;
    }
  }

  const start = (inboxPage - 1) * PAGE_SIZE + 1;
  const end = Math.min(inboxPage * PAGE_SIZE, total);

  bar.innerHTML = `
    <div class="pagination-info">عرض ${start}–${end} من ${total} شكوى</div>
    <div class="pagination-btns">
      <button class="page-btn" onclick="goPage(${inboxPage - 1})" ${inboxPage === 1 ? 'disabled' : ''}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
      ${btns}
      <button class="page-btn" onclick="goPage(${inboxPage + 1})" ${inboxPage === totalPages ? 'disabled' : ''}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
    </div>
  `;
}

window.goPage = function(p) {
  const total = getFilteredComplaints().length;
  const totalPages = Math.ceil(total / PAGE_SIZE);
  if (p < 1 || p > totalPages) return;
  inboxPage = p;
  renderInboxTable();
  document.getElementById('screen-inbox')?.scrollTo({ top: 0 });
};

/* ===== MODAL ===== */
window.openModal = function(id) {
  const c = COMPLAINTS.find(x => x.id === id);
  if (!c) return;
  document.getElementById('modalTitle').textContent = `تفاصيل الشكوى — ${c.id}`;
  document.getElementById('modalBody').innerHTML = `
    <div class="modal-section">
      <div class="modal-section-label">نص الشكوى الكامل</div>
      <div class="modal-section-value">${c.text}</div>
    </div>
    <div class="modal-meta">
      <div class="modal-section">
        <div class="modal-section-label">المشاعر</div>
        <div>${sentimentBadge(c.sentiment)}</div>
      </div>
      <div class="modal-section">
        <div class="modal-section-label">الموضوع</div>
        <div class="modal-section-value">${c.topic}</div>
      </div>
      <div class="modal-section">
        <div class="modal-section-label">الحي</div>
        <div class="modal-section-value">${c.district}</div>
      </div>
      <div class="modal-section">
        <div class="modal-section-label">التاريخ</div>
        <div class="modal-section-value">${formatDate(c.date)}</div>
      </div>
      <div class="modal-section">
        <div class="modal-section-label">الحالة</div>
        <div>${statusBadge(c.status)}</div>
      </div>
      <div class="modal-section">
        <div class="modal-section-label">الأولوية</div>
        <div>${priorityBadge(c.priority)}</div>
      </div>
    </div>
    <div class="modal-section">
      <div class="modal-section-label">الكلمات المفتاحية</div>
      <div class="keywords-list" style="margin-top:6px">${c.keywords.map(k => `<span class="keyword-chip">${k}</span>`).join('')}</div>
    </div>
  `;
  document.getElementById('modalOverlay').classList.add('open');
};

window.closeModal = function(e) {
  if (e.target === document.getElementById('modalOverlay')) {
    document.getElementById('modalOverlay').classList.remove('open');
  }
};
window.closeModalDirect = function() {
  document.getElementById('modalOverlay').classList.remove('open');
};

/* ===== ANALYZE ===== */
const KEYWORD_TOPICS = {
  'إنارة': 'إنارة الشوارع', 'أنارة': 'إنارة الشوارع', 'كهرباء': 'إنارة الشوارع', 'عمود': 'إنارة الشوارع',
  'طريق': 'حالة الطرق', 'شارع': 'حالة الطرق', 'رصيف': 'حالة الطرق', 'حفرة': 'حالة الطرق', 'مطب': 'حالة الطرق',
  'نظافة': 'نظافة بلدية', 'نظيف': 'نظافة بلدية',
  'قمامة': 'إدارة النفايات', 'نفايات': 'إدارة النفايات', 'حاوية': 'إدارة النفايات',
  'حديقة': 'الحدائق والمنتزهات', 'منتزه': 'الحدائق والمنتزهات', 'أشجار': 'الحدائق والمنتزهات',
  'رخصة': 'رخص البناء', 'بناء': 'رخص البناء', 'تصريح': 'رخص البناء',
  'تطبيق': 'خدمات إلكترونية', 'موقع': 'خدمات إلكترونية', 'إلكتروني': 'خدمات إلكترونية'
};
const NEGATIVE_WORDS = ['معطل','مكسور','تالف','خطر','أضرار','رائحة','مشكلة','سيء','ضعيف','قليل','لا يعمل','ازدحام','ممتلئ','متعطل','خراب','إهمال','تأخر','تأخير'];
const POSITIVE_WORDS = ['شكراً','ممتاز','رائع','جميل','تحسن','أحسن','جيد','مبادرة','استجابة سريعة','سريع','سهل'];

function analyzeText(text) {
  let posScore = 0, negScore = 0;
  POSITIVE_WORDS.forEach(w => { if (text.includes(w)) posScore += 2; });
  NEGATIVE_WORDS.forEach(w => { if (text.includes(w)) negScore += 2; });

  if (text.includes('لا') || text.includes('غير') || text.includes('لم')) negScore += 1;
  if (text.includes('أرجو') || text.includes('أطلب') || text.includes('أستفسر')) posScore += 0.5;

  let sentiment;
  if (posScore > negScore + 1) sentiment = 'positive';
  else if (negScore > posScore + 1) sentiment = 'negative';
  else sentiment = 'neutral';

  const confidence = Math.min(95, 55 + Math.abs(posScore - negScore) * 8);

  let topic = 'عام';
  for (const [kw, t] of Object.entries(KEYWORD_TOPICS)) {
    if (text.includes(kw)) { topic = t; break; }
  }

  const priority = negScore > 4 ? 'high' : negScore > 2 ? 'medium' : 'low';

  const keywords = [];
  [...Object.keys(KEYWORD_TOPICS), ...NEGATIVE_WORDS, ...POSITIVE_WORDS].forEach(w => {
    if (text.includes(w) && keywords.length < 5 && !keywords.includes(w)) keywords.push(w);
  });

  const templates = {
    positive: `السيد/السيدة المواطن الكريم،\n\nشكراً جزيلاً على تقييمكم الإيجابي وثقتكم بخدماتنا. يسعدنا سماع آرائكم وملاحظاتكم، ونؤكد لكم استمرار العمل بالمستوى ذاته لتقديم أفضل الخدمات.\n\nمع خالص التقدير،\nفريق خدمة المواطنين`,
    negative: `السيد/السيدة المواطن الكريم،\n\nتلقينا شكواكم وتم تسجيلها في نظامنا برقم مرجعي خاص. نعتذر عن هذا الإزعاج ونؤكد لكم أن الجهة المعنية ستتولى معالجة الأمر في أقرب وقت ممكن. سيتم التواصل معكم خلال 48 ساعة.\n\nمع خالص التقدير،\nإدارة الشكاوى`,
    neutral: `السيد/السيدة المواطن الكريم،\n\nشكراً لتواصلكم مع منصة صدى. تم استلام استفساركم وسيتم الرد عليكم من الجهة المختصة في غضون 24 ساعة عمل.\n\nمع خالص التقدير،\nفريق الدعم`
  };

  return { sentiment, confidence: Math.round(confidence), topic, priority, keywords, template: templates[sentiment] };
}

document.getElementById('analyzeBtn').addEventListener('click', () => {
  const text = document.getElementById('complaintTextarea').value.trim();
  if (!text) { showToast('الرجاء إدخال نص الشكوى أولاً'); return; }

  const result = analyzeText(text);
  const card = document.getElementById('analyzeResult');

  document.getElementById('resultConfidence').textContent = `دقة التحليل: ${result.confidence}%`;
  document.getElementById('resultSentiment').innerHTML = sentimentBadge(result.sentiment);
  document.getElementById('resultTopic').textContent = result.topic;
  document.getElementById('resultPriority').innerHTML = priorityBadge(result.priority);
  document.getElementById('resultKeywords').innerHTML = result.keywords.length
    ? result.keywords.map(k => `<span class="keyword-chip">${k}</span>`).join('')
    : '<span style="color:var(--text-muted);font-size:.83rem">لم يتم اكتشاف كلمات مفتاحية واضحة</span>';
  document.getElementById('resultTemplate').textContent = result.template;

  card.style.display = 'block';
  card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

document.getElementById('clearBtn').addEventListener('click', () => {
  document.getElementById('complaintTextarea').value = '';
  document.getElementById('analyzeResult').style.display = 'none';
});

/* ===== REPORTS ===== */
let monthlyChartInst = null;
function renderReportsScreen() {
  renderTopicsList();
  renderHeatmap();
  if (!monthlyChartInst) {
    setTimeout(() => renderMonthlyChart(), 50);
  }
}

function renderMonthlyChart() {
  if (monthlyChartInst) return;
  const ctx = document.getElementById('monthlyChart');
  if (!ctx) return;
  monthlyChartInst = new Chart(ctx.getContext('2d'), {
    type: 'bar',
    data: {
      labels: MONTHLY_COMPARISON.labels,
      datasets: [
        {
          label: 'إيجابية',
          data: MONTHLY_COMPARISON.positive,
          backgroundColor: 'rgba(56,161,105,.8)',
          borderRadius: 4,
          barPercentage: 0.7
        },
        {
          label: 'محايدة',
          data: MONTHLY_COMPARISON.neutral,
          backgroundColor: 'rgba(160,174,192,.7)',
          borderRadius: 4,
          barPercentage: 0.7
        },
        {
          label: 'سلبية',
          data: MONTHLY_COMPARISON.negative,
          backgroundColor: 'rgba(229,62,62,.75)',
          borderRadius: 4,
          barPercentage: 0.7
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          rtl: true,
          labels: { font: { family: 'Tajawal', size: 12 }, color: '#4A5568' }
        },
        tooltip: {
          rtl: true,
          titleFont: { family: 'Tajawal' },
          bodyFont: { family: 'Tajawal' }
        }
      },
      scales: {
        x: {
          stacked: false,
          grid: { display: false },
          ticks: { font: { family: 'Tajawal', size: 12 }, color: '#718096' },
          border: { display: false }
        },
        y: {
          grid: { color: '#EDF2F7' },
          ticks: { font: { family: 'Tajawal', size: 11 }, color: '#A0AEC0' },
          border: { display: false }
        }
      }
    }
  });
  ctx.parentNode.style.height = '280px';
}

function renderTopicsList() {
  const el = document.getElementById('topicsList');
  if (!el) return;
  el.innerHTML = TRENDING_TOPICS.map(t => `
    <div class="topic-row">
      <div class="topic-row-header">
        <span class="topic-name">${t.name}</span>
        <span class="topic-count">${t.count} شكوى</span>
      </div>
      <div class="topic-bar-wrap">
        <div class="topic-bar-fill" style="width:${t.pct}%"></div>
      </div>
    </div>
  `).join('');
}

function renderHeatmap() {
  const el = document.getElementById('heatmapGrid');
  if (!el) return;
  el.innerHTML = DISTRICT_HEATMAP.map(d => `
    <div class="heatmap-cell lv${d.level}" title="${d.name}: ${d.count} شكوى">
      <div class="hm-district">${d.name}</div>
      <div class="hm-count">${d.count}</div>
    </div>
  `).join('');
}

/* ===== TOAST ===== */
let toastTimer = null;
window.showToast = function(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
};

/* ===== INIT ===== */
function init() {
  setHeaderDate();
  renderRecentTable();
  renderSentimentChart();
  renderTopicChart();
}

init();
