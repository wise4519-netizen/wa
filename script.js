// ハンバーガーメニュー
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.header__nav');

hamburger.addEventListener('click', () => {
  nav.classList.toggle('is-open');
  const spans = hamburger.querySelectorAll('span');
  if (nav.classList.contains('is-open')) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// ナビリンククリックでメニューを閉じる
document.querySelectorAll('.header__nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

// スクロールアニメーション
const fadeEls = document.querySelectorAll(
  '.about__card, .services__card, .prop-card, .flow__step, .testimonial-card, .stats__item, .section-header, .ai-support__content, .ai-support__panel'
);

fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver(
  entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const siblings = Array.from(entry.target.parentElement.children);
        const index = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
);

fadeEls.forEach(el => observer.observe(el));

// フォーム送信ハンドラ
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const original = btn.textContent;
  btn.textContent = '送信中...';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = '送信完了！';
    btn.style.background = '#2e7d52';
    e.target.reset();
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  }, 1200);
}

// スクロール時ヘッダーシャドウ
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  if (window.scrollY > 40) {
    header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.12)';
  } else {
    header.style.boxShadow = '0 1px 0 #e0e6ef';
  }
}, { passive: true });


// Gemini・NotebookLM・Claude Code連携相談ボタンでフォーム内容を補助入力
const aiConsultButtons = document.querySelectorAll('[data-ai-consult], [data-claude-share]');
const inquirySelect = document.querySelector('#inquiry');
const messageTextarea = document.querySelector('#message');

aiConsultButtons.forEach(button => {
  button.addEventListener('click', () => {
    if (inquirySelect) {
      inquirySelect.value = 'ai';
    }

    if (messageTextarea && !messageTextarea.value.trim()) {
      const isClaudeShare = button.matches('[data-claude-share]');
      messageTextarea.value = isClaudeShare
        ? 'Claude Code共有用メモの作成を希望します。希望エリア・予算・間取り・通勤時間・候補物件メモ・確認したい資料を、スタッフと共有しやすい形式に整理してください。'
        : 'Gemini・NotebookLM・Claude Code連携AI相談を希望します。希望エリア・予算・間取り・通勤時間・候補物件メモなどを整理して提案してほしいです。GeminiやNotebookLMで整理した内容があれば追記します。';
    }
  });
});
