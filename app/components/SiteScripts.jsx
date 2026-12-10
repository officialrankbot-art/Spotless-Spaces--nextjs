'use client';

import { useEffect } from 'react';

// This component ports the site's original vanilla-JS behavior (scroll reveal,
// FAQ accordion, residential lead form, walkthrough form, mobile menu) into a Next.js
// client component. It runs once after the page mounts and attaches the same
// DOM event listeners the static site used, so behavior matches exactly.
export default function SiteScripts() {
  useEffect(() => {
    // Reveal on scroll
    const revealEls = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach((el) => io.observe(el));

    // FAQ accordion
    const faqItems = document.querySelectorAll('.faq-item');
    const faqHandlers = [];
    faqItems.forEach((item) => {
      const q = item.querySelector('.faq-q');
      const a = item.querySelector('.faq-a');
      if (item.classList.contains('open')) a.style.maxHeight = a.scrollHeight + 'px';
      const handler = () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach((i) => {
          i.classList.remove('open');
          i.querySelector('.faq-a').style.maxHeight = 0;
        });
        if (!isOpen) {
          item.classList.add('open');
          a.style.maxHeight = a.scrollHeight + 'px';
        }
      };
      q.addEventListener('click', handler);
      faqHandlers.push([q, handler]);
    });

    // Analytics: send lead events to Google Analytics 4 (gtag is set up in app/layout.js).
    // generate_lead and phone_click are marked as key events in GA4.
    function trackEvent(event, params = {}) {
      if (typeof window.gtag === 'function') {
        window.gtag('event', event, params);
      } else {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event, ...params });
      }
    }

    // Track taps on any phone link (header, footer, sticky bar, pages).
    const onPhoneClick = (e) => {
      const link = e.target.closest && e.target.closest('a[href^="tel:"]');
      if (link) trackEvent('phone_click', { link_location: link.dataset.location || 'page' });
    };
    document.addEventListener('click', onPhoneClick);

    // Shared helper: submit a Netlify-detected form via fetch (no page reload).
    // Must POST to the static detection file itself (not "/") under the
    // Next.js Runtime — see public/__forms.html and the migration notes there.
    function submitToNetlify(form) {
      const formData = new FormData(form);
      const body = new URLSearchParams(formData).toString();
      return fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
    }
    // Belt-and-suspenders: never let either form actually navigate the page
    ['residential-form-tag', 'walkthrough-form-tag', 'checklist-form-tag'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('submit', (e) => e.preventDefault());
    });

    // Residential lead form
    const residentialBtn = document.getElementById('residential-submit');
    const onResidentialSubmit = () => {
      const form = document.getElementById('residential-form-tag');
      const error = document.getElementById('residential-error');
      if (!form.checkValidity()) {
        error.textContent = 'Please fill in your name, phone number, and address or zip code.';
        error.style.display = 'block';
        form.reportValidity();
        return;
      }
      error.style.display = 'none';
      const name = document.getElementById('r-name').value.trim().split(' ')[0];
      residentialBtn.disabled = true;
      submitToNetlify(form)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          trackEvent('generate_lead', { form_name: 'residential-lead' });
          document.getElementById('residential-confirm-name').textContent = name ? `, ${name}` : '';
          document.getElementById('residential-form').style.display = 'none';
          document.getElementById('residential-confirm').style.display = 'block';
        })
        .catch((err) => {
          console.error('Residential form submission failed:', err);
          error.textContent = "Sorry, that didn't go through. Please try again, or call us at 267-662-1878.";
          error.style.display = 'block';
        })
        .finally(() => {
          residentialBtn.disabled = false;
        });
    };
    if (residentialBtn) residentialBtn.addEventListener('click', onResidentialSubmit);

    // Commercial walkthrough request form
    const walkthroughBtn = document.getElementById('walkthrough-submit');
    const onWalkthroughSubmit = () => {
      const walkthroughForm = document.getElementById('walkthrough-form-tag');
      const error = document.getElementById('walkthrough-error');
      // Name and a way to reach them are required; without them the lead is lost.
      if (!walkthroughForm.checkValidity()) {
        if (error) {
          error.textContent = 'Please add your name and a phone number or email so we can reach you.';
          error.style.display = 'block';
        }
        walkthroughForm.reportValidity();
        return;
      }
      if (error) error.style.display = 'none';
      const name = document.getElementById('w-name').value.trim().split(' ')[0];
      walkthroughBtn.disabled = true;
      submitToNetlify(walkthroughForm)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          trackEvent('generate_lead', { form_name: 'commercial-walkthrough' });
          document.getElementById('walkthrough-confirm-name').textContent = name ? `, ${name}` : '';
          document.getElementById('walkthrough-form').style.display = 'none';
          document.getElementById('walkthrough-confirm').style.display = 'block';
        })
        .catch((err) => {
          // Don't pretend it worked: tell them, and give them a way to reach us.
          console.error('Walkthrough form submission failed:', err);
          if (error) {
            error.textContent = "Sorry, that didn't go through. Please try again, or call us at 267-662-1878.";
            error.style.display = 'block';
          }
        })
        .finally(() => {
          walkthroughBtn.disabled = false;
        });
    };
    if (walkthroughBtn) walkthroughBtn.addEventListener('click', onWalkthroughSubmit);

    // Commercial checklist download (lead magnet)
    const checklistBtn = document.getElementById('checklist-submit');
    const onChecklistSubmit = () => {
      const form = document.getElementById('checklist-form-tag');
      const error = document.getElementById('checklist-error');
      if (!form.checkValidity()) {
        error.textContent = 'Please add your name and email to get the checklist.';
        error.style.display = 'block';
        form.reportValidity();
        return;
      }
      error.style.display = 'none';
      const name = document.getElementById('c-name').value.trim().split(' ')[0];
      checklistBtn.disabled = true;
      submitToNetlify(form)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          trackEvent('generate_lead', { form_name: 'checklist-download' });
        })
        .catch((err) => {
          // Still give them the checklist; just log the failure.
          console.error('Checklist form submission failed:', err);
        })
        .finally(() => {
          checklistBtn.disabled = false;
          document.getElementById('checklist-confirm-name').textContent = name ? `, ${name}` : '';
          document.getElementById('checklist-form').style.display = 'none';
          document.getElementById('checklist-confirm').style.display = 'block';
        });
    };
    if (checklistBtn) checklistBtn.addEventListener('click', onChecklistSubmit);

    // Mobile menu toggle
    const menuBtn = document.getElementById('menu-toggle');
    const menu = document.getElementById('mobile-menu');
    let onMenuToggle;
    let menuLinkHandlers = [];
    if (menuBtn && menu) {
      const closeMenu = () => {
        menu.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.innerHTML =
          '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
      };
      const openMenu = () => {
        menu.classList.add('open');
        menuBtn.setAttribute('aria-expanded', 'true');
        menuBtn.innerHTML =
          '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 6l12 12M18 6L6 18"/></svg>';
      };
      onMenuToggle = () => (menu.classList.contains('open') ? closeMenu() : openMenu());
      menuBtn.addEventListener('click', onMenuToggle);
      menu.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', closeMenu);
        menuLinkHandlers.push([a, closeMenu]);
      });
    }

    // Cleanup on unmount
    return () => {
      io.disconnect();
      document.removeEventListener('click', onPhoneClick);
      faqHandlers.forEach(([q, handler]) => q.removeEventListener('click', handler));
      if (residentialBtn) residentialBtn.removeEventListener('click', onResidentialSubmit);
      if (walkthroughBtn) walkthroughBtn.removeEventListener('click', onWalkthroughSubmit);
      if (checklistBtn) checklistBtn.removeEventListener('click', onChecklistSubmit);
      if (menuBtn && onMenuToggle) menuBtn.removeEventListener('click', onMenuToggle);
      menuLinkHandlers.forEach(([a, handler]) => a.removeEventListener('click', handler));
    };
  }, []);

  return null;
}
