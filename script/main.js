/**
 * Wadaq Pre-Launch Waitlist Landing Page - Interactions (script/main.js)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mainNav = document.querySelector('.main-nav');

  if (mobileMenuBtn && mainNav) {
    const closeNav = () => {
      mainNav.classList.remove('active');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      const icon = mobileMenuBtn.querySelector('i');
      if (icon) icon.className = 'ri-menu-line';
    };

    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
      mainNav.classList.toggle('active');

      const icon = mobileMenuBtn.querySelector('i');
      if (icon) {
        icon.className = mainNav.classList.contains('active') ? 'ri-close-line' : 'ri-menu-line';
      }
    });

    mainNav.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('click', (e) => {
      if (!mainNav.contains(e.target) && !mobileMenuBtn.contains(e.target) && mainNav.classList.contains('active')) {
        closeNav();
      }
    });
  }

  // 2. Reusable Waitlist Form Handler (Student & Teacher)
  function bindWaitlistForm({ formId, feedbackId, nameInputId, buildSuccessMsg }) {
    const form = document.getElementById(formId);
    const feedback = document.getElementById(feedbackId);
    if (!form || !feedback) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      feedback.className = 'mkt-form-feedback';

      if (!form.checkValidity()) {
        form.reportValidity();
        feedback.textContent = 'يرجى استكمال جميع الحقول المطلوبة بشكل صحيح.';
        feedback.classList.add('is-error');
        return;
      }

      const nameEl = document.getElementById(nameInputId);
      const userName = nameEl ? nameEl.value.trim() : '';
      feedback.textContent = buildSuccessMsg(userName);
      feedback.classList.add('is-success');
      form.reset();
    });
  }

  bindWaitlistForm({
    formId: 'mkt-student-form',
    feedbackId: 'mkt-student-feedback',
    nameInputId: 'student-name',
    buildSuccessMsg: (name) =>
      `تم تسجيل ${name || 'الطالب'} بنجاح في قائمة الانتظار! سنتواصل معك فور الإطلاق بأولوية القبول.`
  });

  bindWaitlistForm({
    formId: 'mkt-teacher-form',
    feedbackId: 'mkt-teacher-feedback',
    nameInputId: 'teacher-name',
    buildSuccessMsg: (name) =>
      `تم استلام طلب انضمام ${name || 'المدرس'} بنجاح! سيتواصل معك فريق ودق الأكاديمي قريباً.`
  });

  // 3. Newsletter Form Validation & Feedback
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterFeedback = document.getElementById('newsletter-feedback');

  if (newsletterForm && newsletterFeedback) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('.newsletter-input');
      newsletterFeedback.className = 'newsletter-feedback';

      if (!emailInput || !emailInput.checkValidity()) {
        newsletterFeedback.textContent = 'يرجى إدخال بريد إلكتروني صحيح.';
        newsletterFeedback.classList.add('is-error');
        return;
      }

      newsletterFeedback.textContent = 'تم اشتراكك بنجاح! ستصلك أخبار الإطلاق أولاً بأول.';
      newsletterFeedback.classList.add('is-success');
      newsletterForm.reset();
    });
  }

  // 4. Scroll Reveal Animation (respecting prefers-reduced-motion)
  const revealItems = document.querySelectorAll('.mkt-reveal');
  if (revealItems.length) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealItems.forEach((item) => observer.observe(item));
    }
  }
});
