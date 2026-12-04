document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.mobile-toggle'),links=document.querySelector('.navlinks');
 if(toggle&&links)toggle.addEventListener('click',()=>{links.classList.toggle('open');toggle.textContent=links.classList.contains('open')?'×':'☰'});
 const form=document.getElementById('lead-form');
 if(form)form.addEventListener('submit',e=>{
  e.preventDefault();if(!form.reportValidity())return;
  const d=new FormData(form),status=document.getElementById('form-status');
  if(d.get('company-fax'))return;
  const interests=d.getAll('interest');
  const message=['VoxBridge AI — Partnership Inquiry','',
   'Name: '+d.get('name'),'Business email: '+d.get('email'),'Agency: '+d.get('company'),
   'Website: '+(d.get('website')||'Not provided'),'Country: '+d.get('country'),
   'Agency type: '+d.get('type'),'Client count: '+(d.get('clients')||'Not provided'),
   'Interested in: '+(interests.join(', ')||'Not specified'),'Message: '+(d.get('message')||'Not provided')].join('\n');
  status.textContent='WhatsApp will open with your inquiry. Review the message and press Send in WhatsApp.';
  window.open('https://wa.me/918534803841?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
 });
});
