var formData = new FormData(this);
        formData.append('service_id', 'service_dpp5avs');
        formData.append('template_id', 'template_3m1z4pl');
        formData.append('user_id', 'gyEPuaPUJ0H93EcLX');
        // var data = {
        //   service_id: 'service_dpp5avs',
        //   template_id: 'template_3m1z4pl',
        //   user_id: 'gyEPuaPUJ0H93EcLX',
        //   template_params: {
        //     from_name: fname,
        //     phone: phoneNum.value,
        //     email_id: email,
        //     message: msg
        //   }
        // };
        // $.ajax('https://api.emailjs.com/api/v1.0/email/send', {
        //   type: 'POST',
        //   data: JSON.stringify(data),
        //   contentType: 'application/json'
        // })
        $.ajax('https://api.emailjs.com/api/v1.0/email/send-form', {
          type: 'POST',
          data: formData,
          contentType: false, // auto-detection
          processData: false // no need to parse formData to string
      })