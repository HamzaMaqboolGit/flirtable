(function(){
  const enhance=()=>{
    const modal=document.querySelector('#auth-layer .auth-modal');
    if(!modal)return;
    const heading=modal.querySelector('h2'); if(heading)heading.textContent='Welcome back';
    const intro=modal.querySelector(':scope>p'); if(intro)intro.textContent='Good to see you again.';
    const email=modal.querySelector('input[name=email]'); if(email){email.placeholder='Enter your email';email.setAttribute('aria-label','Email address')}
    const password=modal.querySelector('input[name=password]'); if(password){password.placeholder='Enter your password';password.setAttribute('aria-label','Password')}
    const terms=document.createElement('div');
    if(!modal.querySelector('.auth-terms')){terms.className='auth-terms';terms.innerHTML='By continuing, you agree to our <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>.';modal.append(terms)}
  };
  const base=window.openAuth;
  if(base)window.openAuth=function(){base();enhance()};
  document.addEventListener('click',e=>{if(e.target.closest('#auth-button'))setTimeout(enhance,0)},{capture:true});
})();
