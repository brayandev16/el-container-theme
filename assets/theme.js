/**
 * El Container — theme.js
 * Global theme JavaScript
 * Design System: The Architectural Monolith
 */

(function () {
  'use strict';

  /* ============================================================
     ACCORDION — Global handler (fallback for any page)
     ============================================================ */
  function initAccordions() {
    document.querySelectorAll('.accordion__trigger').forEach(function (trigger) {
      // Avoid double-binding if already handled by section JS
      if (trigger._ecBound) return;
      trigger._ecBound = true;

      trigger.addEventListener('click', function () {
        var item = trigger.closest('.accordion__item');
        if (!item) return;
        var isOpen = item.classList.contains('is-open');
        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
        var icon = trigger.querySelector('.accordion__icon');
        if (icon) icon.textContent = isOpen ? 'add' : 'remove';
      });
    });
  }

  /* ============================================================
     SKIP TO CONTENT — Smooth focus
     ============================================================ */
  function initSkipToContent() {
    var skip = document.querySelector('.skip-to-content-link');
    if (!skip) return;
    skip.addEventListener('click', function (e) {
      e.preventDefault();
      var target = document.querySelector(skip.getAttribute('href'));
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: false });
      }
    });
  }

  /* ============================================================
     CART NOTIFICATION (global ATC feedback)
     ============================================================ */
  function showCartNotification(message) {
    var notification = document.getElementById('cart-notification');
    if (!notification) return;
    var textEl = notification.querySelector('.cart-notification__text');
    if (textEl) textEl.textContent = message;
    notification.hidden = false;
    setTimeout(function () {
      notification.hidden = true;
    }, 3000);
  }

  /* ============================================================
     GLOBAL ATC via fetch (for product cards on home page)
     ============================================================ */
  function initGlobalATC() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-atc-btn]');
      if (!btn) return;
      e.preventDefault();
      var id = btn.getAttribute('data-product-id');
      if (!id) return;

      var original = btn.textContent.trim();
      btn.textContent = '...';
      btn.disabled = true;

      fetch('/cart/add.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: id, quantity: 1 }),
      })
        .then(function (r) {
          return r.json();
        })
        .then(function (data) {
          btn.textContent = '¡Añadido!';
          showCartNotification('Producto añadido al carrito');
          // Update cart count if exists
          updateCartCount();
          setTimeout(function () {
            btn.textContent = original;
            btn.disabled = false;
          }, 2000);
        })
        .catch(function () {
          btn.textContent = 'Error';
          btn.disabled = false;
          setTimeout(function () {
            btn.textContent = original;
          }, 1500);
        });
    });
  }

  /* ============================================================
     CART COUNT BADGE
     ============================================================ */
  function updateCartCount() {
    fetch('/cart.js')
      .then(function (r) { return r.json(); })
      .then(function (cart) {
        var badges = document.querySelectorAll('[data-cart-count]');
        badges.forEach(function (badge) {
          badge.textContent = cart.item_count;
          badge.hidden = cart.item_count === 0;
        });
      });
  }

  /* ============================================================
     NAV ACTIVE STATE — Mark current page link
     ============================================================ */
  function initNavActive() {
    var path = window.location.pathname;
    document.querySelectorAll('.site-header__nav a').forEach(function (link) {
      try {
        var linkPath = new URL(link.href).pathname;
        if (linkPath === path || (linkPath !== '/' && path.startsWith(linkPath))) {
          link.classList.add('is-active');
        }
      } catch (_) {}
    });
  }

  /* ============================================================
     INIT
     ============================================================ */
  document.addEventListener('DOMContentLoaded', function () {
    initSkipToContent();
    initAccordions();
    initGlobalATC();
    initNavActive();
  });
})();
