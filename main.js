/* Standalone website interactions. No framework or installation required. */
(() => {
  'use strict';
  const menuButton = document.querySelector('button[aria-label="Open menu"]');
  const mobileNav = document.querySelector('nav[aria-label="Mobile"]');
  const panel = mobileNav?.parentElement;
  const header = document.querySelector('header');
  function toggleMenu(open) {
    if (!menuButton || !panel || !mobileNav) return;
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuButton.setAttribute('aria-expanded', String(open));
    panel.classList.toggle('invisible', !open);
    panel.classList.toggle('opacity-0', !open);
    panel.classList.toggle('visible', open);
    panel.classList.toggle('opacity-100', open);
    mobileNav.classList.toggle('-translate-y-3', !open);
    mobileNav.classList.toggle('translate-y-0', open);
    document.body.style.overflow = open ? 'hidden' : '';
    menuButton.innerHTML = open ? '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 6 12 12M6 18 18 6"/></svg>' : '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
  }
  menuButton?.addEventListener('click', () => toggleMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  mobileNav?.addEventListener('click', event => { if (event.target.closest('a')) toggleMenu(false); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') toggleMenu(false); });
  window.addEventListener('resize', () => { if (window.innerWidth >= 1024) toggleMenu(false); });
  function onScroll() {
    if (!header) return;
    header.classList.toggle('border-transparent', window.scrollY <= 8);
    header.classList.toggle('border-border', window.scrollY > 8);
    header.classList.toggle('shadow-[var(--shadow-soft)]', window.scrollY > 8);
    header.classList.toggle('backdrop-blur-md', window.scrollY > 8);
  }
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});
  document.querySelectorAll('[data-faq]').forEach(button => button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    document.querySelectorAll('[data-faq]').forEach(other => {
      const active = other === button && open;
      other.setAttribute('aria-expanded', String(active));
      other.setAttribute('data-state', active ? 'open' : 'closed');
      document.getElementById(other.getAttribute('aria-controls')).hidden = !active;
    });
  }));
  document.querySelectorAll('button[aria-label="Copy account number"]').forEach(button => button.addEventListener('click', async () => {
    const section = button.closest('section');
    const number = button.parentElement.querySelector('p').textContent.trim();
    const status = section.querySelector('[role="status"]');
    try { await navigator.clipboard.writeText(number); status.textContent = 'Account number copied'; }
    catch { status.textContent = 'Please select and copy the account number.'; }
  }));
  function thanks(name) {
    const d = document.createElement('dialog');
    d.style.cssText = 'border:0;border-top:5px solid var(--gold);border-radius:1.25rem;padding:2rem 1.5rem;max-width:min(24rem,calc(100vw - 2rem));text-align:center;background:var(--navy);color:#fff;margin:auto';
    d.innerHTML = '<div style="width:4rem;height:4rem;margin:0 auto;border-radius:50%;background:var(--gold);color:var(--navy);font-size:2.2rem;line-height:4rem">✓</div><h2 class="font-display" style="font-size:1.8rem;margin-top:1rem;color:#fff"></h2><p style="margin-top:.75rem;line-height:1.7;opacity:.9">We have received your message and will get back to you. God bless you.</p><button style="margin-top:1.5rem;border:0;border-radius:999px;padding:.8rem 2rem;font-weight:800;background:var(--gold);color:var(--navy)">Close</button>';
    d.querySelector('h2').textContent = 'Thank you, ' + String(name).trim() + '!';
    d.querySelector('button').onclick = () => d.close();
    d.addEventListener('close', () => d.remove());
    document.body.appendChild(d);
    d.showModal();
  }
  const form = document.querySelector('form');
  // send on button tap too, for viewers that block normal form submission
  form?.querySelector('[type="submit"], button:not([type="button"])')?.addEventListener('click', event => {
    event.preventDefault();
    form.dispatchEvent(new Event('submit', {cancelable:true}));
  });
  form?.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelectorAll('.export-error').forEach(el => el.remove());
    const rules = {name:[2,'Please enter your name'],reach:[5,'Please enter an email or phone number'],subject:[2,'Please add a subject'],message:[10,'Please write a short message (at least 10 characters)']};
    let valid = true;
    for (const [name, [min, message]] of Object.entries(rules)) {
      const field = form.elements.namedItem(name);
      const invalid = field.value.trim().length < min;
      field.setAttribute('aria-invalid', String(invalid));
      if (invalid) { valid=false; const error=document.createElement('span');error.className='export-error';error.textContent=message;field.after(error); }
    }
    const status = form.querySelector('[role="status"]');
    status.textContent = '';
    if (!valid) return;
    const data = new FormData(form);
    data.append('_subject', 'Website message: ' + form.elements.namedItem('subject').value);
    const reach = form.elements.namedItem('reach').value.trim();
    if (/^\S+@\S+\.\S+$/.test(reach)) data.append('email', reach);
    const button = form.querySelector('[type="submit"]') || form.querySelector('button');
    if (button) button.disabled = true;
    status.textContent = 'Sending…';
    fetch('https://formspree.io/f/mbgywvyk', {method:'POST', body:data, headers:{Accept:'application/json'}})
      .then(r => { if (!r.ok) throw new Error(); form.reset(); status.textContent = 'Thank you. Your message has been sent.'; thanks(data.get('name')); })
      .catch(() => { status.textContent = 'Sorry, your message could not be sent. Please try again, or email charityandfaithmissionss@gmail.com.'; })
      .finally(() => { if (button) button.disabled = false; });
  });
  const intro = document.querySelector('.export-intro');
  if (intro) {
    const video = intro.querySelector('video');
    let timer;
    function closeIntro() { clearTimeout(timer);intro.hidden=true;video.pause();try {sessionStorage.setItem('church-intro','seen');} catch {} }
    intro.querySelector('button').addEventListener('click', closeIntro);
    video.addEventListener('ended', closeIntro);video.addEventListener('error', closeIntro);
    try {
      if (!sessionStorage.getItem('church-intro') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        intro.hidden=false;video.muted=true;timer=setTimeout(closeIntro,12000);
        intro.querySelector('button').focus();video.play().catch(closeIntro);
      }
    } catch {closeIntro();}
  }
})();
