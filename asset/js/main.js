
let burger = document.getElementById('navBurger');
let navMenu = document.getElementById('navMenu');
burger.onclick = () => {
  burger.classList.toggle('is-active');
  navMenu.classList.toggle('is-active');
}

let goToTop = document.getElementById('goToTop'), 
pageBody = document.documentElement || document.body;
goToTop.onclick = () => {
  pageBody.scrollTop = 0
}

var navbar = document.getElementById("navbar"),
  hideScroll = window.pageYOffset;
window.onscroll = () => {
  {
    if (pageBody.scrollTop > 100) {
      goToTop.classList.add('is-active')
    } else {
      goToTop.classList.remove('is-active')
    }
  }

  {
    let currentScrollPos = window.pageYOffset;
    if (hideScroll > window.pageYOffset) {
      navbar.style.top = "0";
    } else {

      navbar.style.top = -navbar.clientHeight + 'px';
    }
    hideScroll = currentScrollPos;
  }
  {
    let hero = document.getElementById('hero'),
         burger = document.querySelectorAll('.navbar-burger span'),
         logo = document.querySelector('.logo');
    var i;
    if(pageBody.scrollTop >= hero.clientHeight){
       navbar.classList.remove('transparent');
       navbar.classList.add('has-shadow');
       for(i=0;i<burger.length;i++){
        burger[i].classList.add('is-theme-bg');
       }
       logo.classList.remove('has-text-white');
      logo.classList.add('logo-color');
    }
    else{
      navbar.classList.remove('has-shadow');
      navbar.classList.add('transparent');
      logo.classList.add('has-text-white');
      logo.classList.remove('logo-color');
      for(i=0;i<burger.length;i++){
        burger[i].classList.remove('is-theme-bg');
       }
    }
  }
}

//////////////////////// SEND MAIL FORM VALIDATION ////////////////////

let formBtn = document.getElementById('form-btn'),
  statusMsg = document.getElementById('err'),
  errMsg = document.getElementById('errMsg'),
  phoneNum = document.getElementById('phone');

let text = ''
$('#cForm').on('submit', (event) => {
  event.preventDefault(); // prevent reload

  var fname = document.getElementById('fname').value,
    email = document.getElementById('email').value,
    msg = document.getElementById('msg').value;
  if (fname == '' || email == '' || phoneNum.value == '' || msg == '') {
    text = 'All input field must be filled !!!'
  } else if (msg.length < 15) {
    text = 'Your message may be too short to be relevant'
  } else if (phoneNum.value.length < 10 || phoneNum.value.length > 14) {
    text = 'phone number is invalid'
  } else if (fname.length < 3) {
    text = 'Abbreviated names are Not accepted'
  } else {
    formBtn.classList.add('is-loading')
    var data = {
      service_id: 'service_dpp5avs',
      template_id: 'template_3m1z4pl',
      user_id: 'gyEPuaPUJ0H93EcLX',
      template_params: {
        from_name: fname,
        phone: phoneNum.value,
        email_id: email,
        message: msg
      }
    };
    $.ajax('https://api.emailjs.com/api/v1.0/email/send', {
      type: 'POST',
      data: JSON.stringify(data),
      contentType: 'application/json'
    }).done(() => {
      if (statusMsg.classList.contains('is-danger')) {
        statusMsg.classList.replace('is-danger', 'is-success')
      } // no need to set an else condition since is-danger is already in the Html element'
      formBtn.classList.remove('is-loading')
      errMsg.innerHTML = '<i class="fa fa-check"></i>$nbsp;message sent successfully';
      formBtn.innerText = 'sent'
      formBtn.disabled = true;
    }).fail((error) => {
      errMsg.innerText = 'something went wrong, your message could not be sent !!';
      setTimeout(() => {
        formBtn.classList.remove('is-loading');
      }, 1500);
      console.table(JSON.stringify(error));
    });
  }
  errMsg.innerText = text;
  statusMsg.classList.add('is-active');
});  // end of form



const deleteMsg = (y) => {
  document.getElementById(y).classList.remove('is-active');
}
