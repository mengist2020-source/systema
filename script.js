(() => {
 const toggle=document.querySelector('.menu'),nav=document.querySelector('#links');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));}
 const cfg=window.SYSTEMA_CONFIG||{};const link=document.querySelector('#application-link');const status=document.querySelector('#application-status');
 if(link&&cfg.applicationUrl){link.href=cfg.applicationUrl;link.target='_blank';link.rel='noopener';if(status)status.textContent='The online application opens in a new tab.';}
 const form=document.querySelector('#contact-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\n\nMessage:\n${d.get('message')}`);location.href=`mailto:${cfg.contactEmail||'info@systema.com.et'}?subject=${encodeURIComponent(d.get('subject')||'SYSTEMA enquiry')}&body=${body}`;});
 const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
})();
