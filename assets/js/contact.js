(()=>{'use strict';
const form=document.getElementById('feedbackForm');
if(form){
  const status=document.getElementById('feedbackStatus');
  const submit=form.querySelector('button[type="submit"]');
  const CONFIG={serviceID:'service_656tt57',adminTemplateID:'template_h89ldyk',visitorTemplateID:'template_suh2iqj',publicKey:'isQO3g77gJHdLCPXr',adminEmail:'umarsharr@gmail.com'};
  const say=(message,isError=false)=>{status.textContent=message;status.classList.toggle('error',isError)};
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    const data=new FormData(form);
    if(String(data.get('website')||'').trim())return;
    if(!window.emailjs){say('The feedback service is unavailable right now. Please try again later.',true);return;}
    const name=String(data.get('from_name')).trim();
    const email=String(data.get('from_email')).trim();
    const category=String(data.get('category')).trim();
    const rating=`${data.get('rating')} / 5`;
    const message=String(data.get('message')).trim();
    if(!name||!email||!category||!message){say('Please complete all fields before sending.',true);return;}
    submit.disabled=true;submit.querySelector('span').textContent='TRANSMITTING…';say('Sending your feedback securely…');
    try{
      window.emailjs.init({publicKey:CONFIG.publicKey});
      await window.emailjs.send(CONFIG.serviceID,CONFIG.adminTemplateID,{from_name:name,from_email:email,category,rating,message,to_email:CONFIG.adminEmail});
      let confirmationSent=true;
      try{await window.emailjs.send(CONFIG.serviceID,CONFIG.visitorTemplateID,{to_name:name,to_email:email,category,rating,message,from_name:name,from_email:email});}
      catch(error){confirmationSent=false;console.warn('Visitor confirmation email could not be sent.',error);}
      form.reset();
      say(confirmationSent?'Feedback received. A confirmation email has been sent to you.':'Feedback received. Your message was delivered, but the confirmation email could not be sent.');
    }catch(error){console.error('Feedback submission failed.',error);say('Your feedback could not be sent. Please check your connection and try again.',true);}
    finally{submit.disabled=false;submit.querySelector('span').textContent='SEND FEEDBACK';}
  });
}
document.querySelectorAll('.contact-links a').forEach(link=>{link.addEventListener('pointerdown',e=>{const r=link.getBoundingClientRect();link.style.setProperty('--press-x',`${e.clientX-r.left}px`);link.style.setProperty('--press-y',`${e.clientY-r.top}px`);link.classList.add('link-pressed');setTimeout(()=>link.classList.remove('link-pressed'),420)})});
})();
