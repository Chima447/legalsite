let goToTop = document.getElementById('goToTop'), pageBody = document.documentElement || document.body;
window.onscroll = () => {
  if (pageBody.scrollTop > 100) {
    goToTop.classList.add('is-active')
  } else {
    goToTop.classList.remove('is-active')
  }
}

//////////////////////// SEND MAIL FORM VALIDATION ////////////////////
const deleteMsg = (y) => {
  document.getElementById(y).classList.remove('is-active');
}

let formBtn = document.getElementById('form-btn'),
  statusMsg = document.getElementById('err'),
  errMsg = document.getElementById('errMsg'),
  phoneNum = document.getElementById('phone'),
  err = document.getElementById('phoneErr');
phoneNum.onkeydown = () => {
  if (phoneNum.value.length < 10 || phoneNum.value.length > 14) {
    err.classList.add('is-active')
  } else {
    err.classList.remove('is-active')
  }
}
phoneNum.onblur = () => {
  if (err.classList.contains('is-active')) {
    err.classList.remove('is-active')
  }
}


$('#cForm').on('submit', (event) => {
  event.preventDefault(); // prevent reload
  statusMsg.classList.add('is-active');
  var fname = document.getElementById('fname').value,
    email = document.getElementById('email').value,
    msg = document.getElementById('msg').value;
  if (fname == '' || email == '' || phoneNum.value == '' || msg == '') {
    errMsg.innerText = 'All input field must be filled !!!'
  } else if (msg.length < 15) {
    errMsg.innerText = 'Your message may be too short to be relevant'
  } else {
    if (phoneNum.value.length < 10 || phoneNum.value.length > 14) {
      errMsg.innerText = 'phone number is invalid'
    } else if (fname.length < 3) {
      errMsg.innerText = 'Name is invalid'

    } else {
      formBtn.classList.add('is-loading')
      var data = {
        service_id: '',
        template_id: '',
        user_id: '',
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
        errMsg.innerText = 'message sent successfully';
        formBtn.disabled = true;
        formBtn.classList.remove('is-loading')
      }).fail((error) => {
        errMsg.innerText = 'something went wrong, your message could not be sent !!';
        setTimeout(() => {
          formBtn.classList.remove('is-loading');
        }, 1500);
        console.table(error);

      });

    }
  }
});
