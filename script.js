/* =============================================
   MOIA MANAGER — script.js
   بيانات تجريبية ومنطق مشترك
   ============================================= */

/* ---- MOCK DATA ---- */
const MOIA = {

  user: {
    name: 'د. سلطان العمري',
    role: 'مدير إدارة صيانة المساجد',
    dept: 'وكالة الوزارة لشؤون المساجد',
    perm: 'مدير'
  },

  kpis: {
    total:    284,
    done:     196,
    progress: 62,
    late:     26,
    monthlyPct: 78,
    yearlyPct:  69,
  },

  monthly: [
    { label:'محرم',    val:38 },
    { label:'صفر',     val:45 },
    { label:'ربيع 1',  val:52 },
    { label:'ربيع 2',  val:41 },
    { label:'جمادى 1', val:60 },
    { label:'جمادى 2', val:55 },
    { label:'رجب',     val:67 },
    { label:'شعبان',   val:72 },
    { label:'رمضان',   val:38 },
    { label:'شوال',    val:81 },
    { label:'القعدة',  val:74 },
    { label:'الحجة',   val:88 },
  ],

  byType: [
    { label:'صيانة دورية', val:112, pct:39, color:'#14532d' },
    { label:'إصلاح عاجل',  val:74,  pct:26, color:'#d4af37' },
    { label:'تطوير وتهيئة',val:58,  pct:20, color:'#1d4ed8' },
    { label:'شكاوى',       val:40,  pct:15, color:'#ef4444' },
  ],

  byDept: [
    { label:'صيانة المساجد',  val:96, color:'#14532d' },
    { label:'التطوير والتهيئة',val:74, color:'#1d4ed8' },
    { label:'الشؤون الدينية', val:58, color:'#d4af37' },
    { label:'المتابعة والتوثيق',val:34, color:'#ef4444' },
    { label:'الموارد البشرية', val:22, color:'#7c3aed' },
  ],

  employees: [
    {
      id:1, name:'م. أحمد العتيبي', role:'مهندس معاينة ميدانية',
      dept:'إدارة صيانة المساجد', status:'نشط', perm:'موظف',
      total:48, done:42, progress:4, late:2, avgDays:3.2
    },
    {
      id:2, name:'م. خالد الشمري', role:'مشرف صيانة',
      dept:'إدارة صيانة المساجد', status:'نشط', perm:'مشرف',
      total:61, done:58, progress:2, late:1, avgDays:2.8
    },
    {
      id:3, name:'م. فيصل الزهراني', role:'مهندس تطوير',
      dept:'إدارة التطوير والتهيئة', status:'نشط', perm:'موظف',
      total:39, done:32, progress:5, late:2, avgDays:4.1
    },
    {
      id:4, name:'م. ناصر الحربي', role:'مهندس مدني',
      dept:'إدارة صيانة المساجد', status:'نشط', perm:'موظف',
      total:27, done:24, progress:3, late:0, avgDays:2.5
    },
    {
      id:5, name:'م. راشد الدوسري', role:'مراقب ميداني',
      dept:'إدارة المتابعة والتوثيق', status:'نشط', perm:'موظف',
      total:44, done:31, progress:9, late:4, avgDays:5.7
    },
    {
      id:6, name:'م. تركي العسيري', role:'مهندس معماري',
      dept:'إدارة التطوير والتهيئة', status:'انتداب', perm:'موظف',
      total:22, done:18, progress:4, late:0, avgDays:3.8
    },
    {
      id:7, name:'م. عبدالله القحطاني', role:'مهندس كهربائي',
      dept:'إدارة صيانة المساجد', status:'غير نشط', perm:'قارئ فقط',
      total:15, done:15, progress:0, late:0, avgDays:2.1
    },
    {
      id:8, name:'م. محمد السلمي', role:'مشرف جودة',
      dept:'إدارة المتابعة والتوثيق', status:'نشط', perm:'مشرف',
      total:33, done:29, progress:3, late:1, avgDays:3.0
    },
  ],

  transactions: [
    { id:'MOIA-2025-04891', type:'صيانة دورية', dept:'إدارة صيانة المساجد',   emp:'م. أحمد العتيبي',   date:'15 ذو الحجة', status:'قيد المعالجة' },
    { id:'MOIA-2025-04756', type:'إصلاح عاجل',  dept:'إدارة صيانة المساجد',   emp:'م. خالد الشمري',    date:'10 ذو الحجة', status:'مكتمل'       },
    { id:'MOIA-2025-04612', type:'تطوير',        dept:'إدارة التطوير',          emp:'م. فيصل الزهراني',  date:'5 ذو الحجة',  status:'مكتمل'       },
    { id:'MOIA-2025-04501', type:'صيانة دورية', dept:'إدارة صيانة المساجد',   emp:'م. راشد الدوسري',   date:'28 ذي القعدة',status:'قيد المراجعة'},
    { id:'MOIA-2025-04388', type:'شكوى',         dept:'إدارة المتابعة',         emp:'م. محمد السلمي',    date:'20 ذي القعدة',status:'متأخر'        },
  ]
};

/* ---- UTILS ---- */

/** Inject nav user info */
function initNavUser() {
  const u = MOIA.user;
  const uname = document.getElementById('nav-uname');
  const urole = document.getElementById('nav-urole');
  if (uname) uname.textContent = u.name;
  if (urole) urole.textContent = u.role;
}

/** Status badge HTML */
function statusBadge(status) {
  const map = {
    'مكتمل':       'badge-green',
    'قيد المعالجة':'badge-blue',
    'قيد المراجعة':'badge-amber',
    'متأخر':       'badge-red',
    'نشط':         'badge-green',
    'إجازة':       'badge-gold',
    'انتداب':      'badge-blue',
    'غير نشط':     'badge-gray',
  };
  const icon = {
    'مكتمل':'fa-check','قيد المعالجة':'fa-hourglass-half',
    'قيد المراجعة':'fa-clock','متأخر':'fa-exclamation-circle',
    'نشط':'fa-circle-dot','إجازة':'fa-umbrella-beach',
    'انتداب':'fa-arrow-right-arrow-left','غير نشط':'fa-circle-xmark',
  };
  const cls = map[status] || 'badge-gray';
  const ico = icon[status] || 'fa-circle';
  return `<span class="badge ${cls}"><i class="fa-solid ${ico}" style="font-size:8px;"></i> ${status}</span>`;
}

/** Permission badge */
function permBadge(perm) {
  const map = { 'مدير':'perm-admin','مشرف':'perm-super','موظف':'perm-emp','قارئ فقط':'perm-reader' };
  return `<span class="perm-badge ${map[perm]||'perm-reader'}"><i class="fa-solid fa-shield-halved" style="font-size:8px;"></i> ${perm}</span>`;
}

/** Animate counter */
function animCount(id, target, duration=1600) {
  const el = document.getElementById(id);
  if (!el) return;
  let v = 0;
  const step = target / (duration / 16);
  const t = setInterval(() => {
    v += step;
    if (v >= target) { v = target; clearInterval(t); }
    el.textContent = Math.round(v).toLocaleString('ar-EG');
  }, 16);
}

/** Animate bar */
function animBar(id, pct, delay = 200) {
  setTimeout(() => {
    const el = document.getElementById(id);
    if (el) el.style.width = pct + '%';
  }, delay);
}

/** Show toast */
function showToast(msg, type='success') {
  const wrap = document.getElementById('toastWrap');
  if (!wrap) return;
  const t = document.createElement('div');
  t.className = 'toast';
  t.style.background = type === 'success' ? 'var(--green-800)' : '#dc2626';
  t.innerHTML = `<i class="fa-solid ${type==='success'?'fa-circle-check':'fa-circle-xmark'}"></i> ${msg}`;
  wrap.appendChild(t);
  setTimeout(() => { t.style.opacity='0'; t.style.transition='opacity .4s'; setTimeout(()=>t.remove(), 400); }, 3000);
}

/** Open / close modal */
function openModal(id) { document.getElementById(id)?.classList.add('show'); }
function closeModal(id) { document.getElementById(id)?.classList.remove('show'); }

/** Donut SVG */
function buildDonut(data, r=52, cx=60, cy=60) {
  const total = data.reduce((a,b)=>a+b.val, 0);
  let offset = 0;
  const circumference = 2 * Math.PI * r;
  let paths = '';
  data.forEach(d => {
    const fraction = d.val / total;
    const dash = fraction * circumference;
    const gap  = circumference - dash;
    paths += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none"
      stroke="${d.color}" stroke-width="14"
      stroke-dasharray="${dash} ${gap}"
      stroke-dashoffset="${-offset}"
      transform="rotate(-90 ${cx} ${cy})"/>`;
    offset += dash;
  });
  return `<svg width="120" height="120" class="donut-svg">${paths}
    <text x="${cx}" y="${cy+5}" text-anchor="middle" font-family="Tajawal" font-size="13" font-weight="800" fill="#14532d">${total}</text>
  </svg>`;
}

/* On DOM ready */
document.addEventListener('DOMContentLoaded', () => {
  initNavUser();
});
