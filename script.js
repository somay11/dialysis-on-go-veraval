// ===== PRELOADER DISMISSAL =====
window.addEventListener('load', function () {
  setTimeout(function () {
    var pre = document.getElementById('pre-splash');
    if (pre) pre.classList.add('hide');
  }, 1600);
});

// Fallback in case load event already fired
(function () {
  if (document.readyState === 'complete') {
    setTimeout(function () {
      var pre = document.getElementById('pre-splash');
      if (pre) pre.classList.add('hide');
    }, 1600);
  }
})();

// ===== NAVBAR SCROLL STATE =====
var navbar = document.getElementById('main-navbar');
function onScrollNav() {
  if (navbar) {
    if (window.scrollY > 20) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', onScrollNav, { passive: true });
onScrollNav();

// ===== MOBILE MENU TOGGLE =====
var menuToggle = document.getElementById('mobile-menu-toggle');
var mobileMenu = document.getElementById('mobile-menu');
if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', function (e) {
    e.stopPropagation();
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a, button').forEach(function (el) {
    el.addEventListener('click', function () {
      mobileMenu.classList.remove('open');
    });
  });
  document.addEventListener('click', function (e) {
    if (!navbar.contains(e.target)) mobileMenu.classList.remove('open');
  });
}

// ===== ACTIVE NAV LINK ON SCROLL =====
var sections = document.querySelectorAll('section[id]');
var navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
function setActiveLink() {
  var pos = window.scrollY + 120;
  var currentId = '';
  sections.forEach(function (sec) {
    if (pos >= sec.offsetTop) currentId = sec.getAttribute('id');
  });
  navLinks.forEach(function (link) {
    link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
  });
}
window.addEventListener('scroll', setActiveLink, { passive: true });
setActiveLink();

// ===== SCROLL REVEAL (IntersectionObserver) =====
var revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(function (el) { revealObserver.observe(el); });
} else {
  revealEls.forEach(function (el) { el.classList.add('revealed'); });
}

// ===== FAQ ACCORDION =====
var faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(function (item) {
  var q = item.querySelector('.faq-q');
  if (q) {
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      // Close all
      faqItems.forEach(function (other) {
        other.classList.remove('open');
        var btn = other.querySelector('.faq-q');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      // Open the clicked one if it wasn't open
      if (!isOpen) {
        item.classList.add('open');
        q.setAttribute('aria-expanded', 'true');
      }
    });
  }
});

// ===== REQUEST FORM =====
var form = document.getElementById('request-form');
var formMsg = document.getElementById('form-msg');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('name').value.trim();
    var phone = document.getElementById('phone').value.trim();
    if (!name || !phone) {
      formMsg.textContent = 'Please fill in your name and phone number.';
      formMsg.style.color = 'var(--rose-600)';
      return;
    }
    var travelDate = document.getElementById('travel-date').value;
    var sessions = document.getElementById('sessions').value;
    var message = document.getElementById('message').value.trim();

    // Build a WhatsApp / mailto style summary
    var summary = 'New Holiday Dialysis Request (Veraval)%0A%0A' +
      'Name: ' + encodeURIComponent(name) + '%0A' +
      'Phone: ' + encodeURIComponent(phone) + '%0A' +
      'Travel Date: ' + encodeURIComponent(travelDate || 'Not specified') + '%0A' +
      'Sessions: ' + encodeURIComponent(sessions || 'Not specified') + '%0A' +
      'Message: ' + encodeURIComponent(message || 'Not specified');

    formMsg.textContent = 'Thank you! Your request has been submitted. Our team will contact you shortly.';
    formMsg.style.color = 'var(--primary)';
    form.reset();

    // Open WhatsApp with prefilled message (optional convenience)
    // window.open('https://wa.me/918750004177?text=' + summary, '_blank');
  });
}

// ===== FLOATING SUPPORT POPUP =====
var supportBtn = document.getElementById('support-btn');
var supportPopup = document.getElementById('support-popup');
if (supportBtn && supportPopup) {
  supportBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    supportPopup.classList.toggle('open');
  });
  document.addEventListener('click', function (e) {
    if (!supportPopup.contains(e.target)) supportPopup.classList.remove('open');
  });
}
