/* ============================================================================
 * GIN Editorial Page Interactions:
 * - Progressive Scroll Word-Contrast Reveal
 * - Warm Paper <-> Quiet Graphite Page Theme Switch
 * - Bilingual EN / VI Copy Switch
 * - Workflow Carousel Navigation & Live Studio Deep-Jump
 * ============================================================================ */

const I18N = {
  en: {
    annText: 'Quiet Luxury Graphite & Multi-Agent Swarm Studio preview is live.',
    annLink: 'Release notes →',
    navStudio: 'Swarm Studio',
    navSurfaces: 'Surfaces',
    navWorkflows: 'Workflows',
    navDocs: 'Docs',
    heroLockup: 'GIN v0.9 Preview · Native Rust Core · Parallel Swarm Studio',
    heroTitleA: 'Command parallel agents.',
    heroTitleB: 'Ship at studio precision.',
    heroSub: 'An autonomous desktop coding studio where specialist AI engineers research, build, polish, and verify inside isolated workspaces — while you stay effortlessly in control.',
    heroCtaA: 'Explore Live Studio ↓',
    heroCtaB: 'Star on GitHub ↗',
    manifesto: 'Single-threaded coding hits a ceiling. GIN gives you a calm mission studio where specialist agents work in parallel sandboxes, stream live telemetry, take mid-turn steering, and wait for your verification before landing a single line.',
    wfTitle: 'Built for real engineering workflows.',
    wfSub: 'Move from prompt-by-prompt micromanagement to calm multi-agent orchestration across research, core code, UI craft, and independent QA.',
    trackSoloTag: 'For Solo Builders',
    trackSoloTitle: 'Full power. Zero lock-in.',
    trackSoloDesc: 'Bring your own OpenRouter, Anthropic, OpenAI, or Gemini keys — or run 100% locally with Ollama & free-tier models.',
    trackTeamTag: 'For Power Engineers',
    trackTeamTitle: 'Parallel scale. Strict control.',
    trackTeamDesc: 'Dispatch isolated share/branch workers, cap live USD spend, inspect unified diffs, and connect external Remote Agent Bridges.',
    closingTitle: 'Orchestrate your next build with calm precision.',
    closingSub: 'Explore the interactive browser sandbox above, browse full documentation on GitHub, or request Early Access for upcoming desktop installers.',
  },
  vi: {
    annText: 'Bản xem trước Quiet Luxury Graphite & Multi-Agent Swarm Studio đã ra mắt.',
    annLink: 'Ghi chú phát hành →',
    navStudio: 'Swarm Studio',
    navSurfaces: 'Bề mặt',
    navWorkflows: 'Quy trình',
    navDocs: 'Tài liệu',
    heroLockup: 'GIN v0.9 Preview · Lõi Rust Native · Điều phối Đa Tác Nhân',
    heroTitleA: 'Điều phối đội agent song song.',
    heroTitleB: 'Đạt độ chính xác cấp studio.',
    heroSub: 'Không gian lập trình tự hành trên máy tính cá nhân — nơi các kỹ sư AI chuyên trách cùng nghiên cứu, viết lõi, hoàn thiện giao diện và kiểm thử trong sandbox tách biệt dưới quyền kiểm soát trọn vẹn của bạn.',
    heroCtaA: 'Trải nghiệm Studio Trực tiếp ↓',
    heroCtaB: 'Xem trên GitHub ↗',
    manifesto: 'Lập trình đơn luồng sớm chạm trần. GIN mang đến bảng điều phối tĩnh tại, nơi các agent chuyên trách chạy song song trong sandbox tách biệt, báo tiến độ theo thời gian thực, nhận lệnh bẻ lái giữa lượt và chỉ gộp code khi bạn nghiệm thu.',
    wfTitle: 'Thiết kế cho quy trình kỹ thuật thực chiến.',
    wfSub: 'Chuyển từ nhắc từng câu rời rạc sang điều phối đa tác nhân mạch lạc xuyên suốt nghiên cứu, thuật toán lõi, giao diện và kiểm thử độc lập.',
    trackSoloTag: 'Dành cho Cá nhân',
    trackSoloTitle: 'Toàn lực. Không ràng buộc.',
    trackSoloDesc: 'Dùng khóa API riêng (OpenRouter, Anthropic, OpenAI, Gemini) hoặc chạy 100% nội bộ qua Ollama và các model miễn phí.',
    trackTeamTag: 'Dành cho Kỹ sư Chuyên sâu',
    trackTeamTitle: 'Chạy song song. Kiểm soát tuyệt đối.',
    trackTeamDesc: 'Phân tách sandbox share/branch, đặt trần ngân sách trực tiếp, soi từng dòng diff và kết nối Remote Agent Bridge.',
    closingTitle: 'Sẵn sàng điều phối dự án tiếp theo đầy tinh gọn?',
    closingSub: 'Trải nghiệm bản demo tương tác ngay trên trang này, đọc tài liệu đầy đủ trên GitHub hoặc đăng ký Early Access cho bộ cài desktop sắp tới.',
  },
};

// 1. Progressive Word-Contrast Reveal for Manifesto Statement
function hydrateRevealWords(el) {
  if (!el) return;
  const text = el.textContent.trim();
  el.innerHTML = text
    .split(/\s+/)
    .map((w) => `<span class="reveal-word">${w}</span>`)
    .join(' ') + '<span class="manifesto-cursor" aria-hidden="true"></span>';
}

function updateRevealProgress() {
  const el = document.getElementById('manifesto-text');
  if (!el) return;
  const words = el.querySelectorAll('.reveal-word');
  if (!words.length) return;
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || 800;
  // Smoothly progress from 0.25 (when entering viewport) to 1.0 (when near upper-middle)
  const raw = (vh * 0.92 - rect.top) / (vh * 0.62 + rect.height * 0.35);
  const progress = Math.max(0.28, Math.min(1, raw));
  const litCount = Math.round(progress * words.length);
  words.forEach((w, idx) => w.classList.toggle('is-lit', idx < litCount));
}

const manifestoEl = document.getElementById('manifesto-text');
hydrateRevealWords(manifestoEl);
updateRevealProgress();
window.addEventListener('scroll', updateRevealProgress, { passive: true });
window.addEventListener('resize', updateRevealProgress, { passive: true });

// 2. Dismissible Announcement Strip
const annBar = document.getElementById('announce-bar');
document.getElementById('announce-close')?.addEventListener('click', () => {
  annBar?.classList.add('is-hidden');
});

// 3. Page Theme Toggle (Editorial Warm Paper <-> Quiet Luxury Graphite)
const pageThemeBtn = document.getElementById('page-theme-btn');
pageThemeBtn?.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-page-theme') === 'paper' ? 'graphite' : 'paper';
  document.documentElement.setAttribute('data-page-theme', next);
  pageThemeBtn.textContent = next === 'paper' ? 'Graphite' : 'Paper';
  window.dispatchEvent(new CustomEvent('gin:page-theme-changed', { detail: { theme: next } }));
});

// 4. Live Bilingual Switcher (EN / VI)
let currentLang = 'en';
const langBtn = document.getElementById('lang-toggle-btn');
langBtn?.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'vi' : 'en';
  document.documentElement.lang = currentLang;
  langBtn.textContent = currentLang === 'en' ? 'VI' : 'EN';
  const dict = I18N[currentLang];
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (key && dict[key]) node.textContent = dict[key];
  });
  if (manifestoEl && dict.manifesto) {
    manifestoEl.textContent = dict.manifesto;
    hydrateRevealWords(manifestoEl);
    updateRevealProgress();
  }
});

// 5. Horizontal Workflow Carousel Controls
const wfTrack = document.getElementById('wf-track');
document.getElementById('wf-prev')?.addEventListener('click', () => {
  wfTrack?.scrollBy({ left: -380, behavior: 'smooth' });
});
document.getElementById('wf-next')?.addEventListener('click', () => {
  wfTrack?.scrollBy({ left: 380, behavior: 'smooth' });
});

// 6. Workflow Cards -> Deep Jump into Live Interactive Studio
document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tab = btn.getAttribute('data-jump-tab') || 'crew';
    const relayMode = btn.getAttribute('data-jump-relay') || undefined;
    const toast = btn.getAttribute('data-jump-toast') || `Switched live demo to ${tab}`;
    window.dispatchEvent(new CustomEvent('gin:demo-jump', { detail: { tab, relayMode, toast } }));
    document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});
