// Basic interactions for consultant site

// year
document.getElementById('year').textContent = new Date().getFullYear();

// toast
const toast = document.getElementById('toast');
function showToast(msg, tm=3000){
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(()=> toast.classList.remove('show'), tm);
}

// Call button
document.getElementById('callBtn').addEventListener('click', ()=>{
  window.location.href = 'tel:+923000000000'; // change number
});

// Contact form (EmailJS ready)
(function(){
  try{ emailjs.init("YOUR_PUBLIC_KEY"); }catch(e){ /* EmailJS not loaded yet */ }
})();

const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', function(e){
  e.preventDefault();
  status.textContent = 'Sending...';

  const payload = {
    from_name: document.getElementById('c_name').value,
    phone: document.getElementById('c_phone').value,
    email: document.getElementById('c_email').value,
    service: document.getElementById('c_service').value,
    message: document.getElementById('c_msg').value
  };

  // EmailJS example (replace IDs)
  emailjs.send('YOUR_SERVICE_ID','YOUR_TEMPLATE_ID', payload).then(()=>{
    status.textContent = '';
    showToast('Request sent! We will contact you soon.');
    form.reset();
  }, (err)=>{
    console.error(err);
    status.textContent = '';
    showToast('Send failed — try again or call directly.');
  });
});
