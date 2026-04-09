const express = require('express');
const app = express();
const path = require('path');
const port = 10000
;

app.use(express.static('asset'));
app.set('views', path.join(__dirname, './views'));
app.set('view engine', 'ejs');


app.get('/', (req, res) => {

    const text = 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Saepe nobis quasi explicabo perferendis libero deserunt neque possimus obcaecati mollitia voluptatum?'

    const card1 = [
        {
            icon: 'fa fa-landmark', title: "Civil Law", body: text
        },
        {
            icon: 'fa fa-gavel', title: "Criminal Law", body: text
        },
        {
            icon: 'fa fa-hand-holding-usd', title: "Business Law", body: text
        },
    ];
    const card2 = [
        {
            icon: 'fa fa-hand', title: "Human Right Law",body: text
        },
        {
            icon: 'fa fa-globe', title: "Cyber Law", body: text
        },
        {
            icon: 'fa fa-graduation-cap', title: "Education Law", body: text
        },
    ];
    const feature = [
        {icon:'far fa-check-circle', title:'Legal', subtitle:'Govt. approved'},
        {icon:'fa fa-user-tie', title:'Attorneys', subtitle:'Expert attorneys'},
        {icon:'far fa-thumbs-up', title:'Success', subtitle:'won many cases'},
        {icon:'far fa-handshake', title:'Support', subtitle:'Quick support'}
    ]

    res.render('index', {
        title: 'Home',
        card1: card1,
        card2: card2,
        feature : feature,
      
    });
})

app.get('/contact', (req, res) => {
    const fields = [
        { id:'fname', label: 'Name', icon: 'fas fa-user', placeholder: 'Enter your full name',type:'text' },
        { id:'phone', label: 'Phone Number', icon: 'fas fa-phone', placeholder: 'Enter your phone number',type:'number' },
        { id:'email', label: 'E-mail', icon: 'fas fa-envelope', placeholder: 'Enter your email address',type:'email' },
    ]
    const details = [
        {
            icon: 'fa fa-map-marker-alt', subject: 'location', value: 'Maitama, Abuja, Nigeria'
        },
        {
            icon: 'fa fa-phone-alt', subject: 'Phone', value: '+234XXXXXXXXX'
        },
        {
            icon: 'fa fa-envelope', subject: 'E-mail Address', value: 'abc@gmail.com'
        },
    ];
    res.render('contact', { title: 'Contact', details: details, fields: fields })
})

app.get('/faq', (req, res) => {
    const accordions = [
        {
            question: "Is this Law Firm the right law firm for me? / Why should I trust your firm with my case",
            body: 'Choosing a law firm to represent you and your case is one of the most important decisions you can make. We understand that your case is important to you and choosing the right firm and attorneys to represent you could make the difference for your case. This Law Firm is a boutique law firm with many dedicated trial attorneys with years of combined experience. Being that we are a boutique firm, we are able to dedicate the appropriate resources and time to manage your case.'
        },
        {
            question: "What types of cases does your law firm handle",
            body: 'we handle claims at all levels of litigation. Our areas of practice include Business Law, Employment and Labor Law, Intellectual Property/Technology Transactions, and Litigation.'
        },
        {
            question: "Do I need to come into your office and meet you in person to receive legal services",
            body: 'It is preferable for you to come to our office so that you can become acquainted with the staff who will be working diligently on your case. However, when it is not possible for you to come to our office, we can schedule a date and time to meet with you at a location that is more convenient for you. In addition, we can facilitate business electronically to save you time and money.'
        },
        {
            question: "Will I have to go to court",
            body: 'You will not necessarily have to go to court. Throughout the process of representing our clients, we constantly strive to achieve the most cost effective solution. Taking into consideration the strength of the evidence in your case, your plausible performance during a deposition, and your need for closure. The majority of cases settle before ever getting to trial. However, we have the extensive trial experience needed to be able to confidently stand with you, counsel you, prepare your for court, and most importantly be able to actively represent you in a court of law.'
        },
        {
            question: "What can I expect from you",
            body: 'You can expect to have experienced trial attorneys at your disposal. Attorneys whom both prior clients and other lawyers are willing to refer due to their knowledge of our unique legal strengths, our ability to effectively advocate difficult and complex cases, and our desire to work cooperatively and ethically to attain favorable results for our clients.'
        },
        {
            question: "What is expected of me as a client of your firm",
            body: 'We want you to trust that we are here to help you during the difficult times that arise when being faced with a lawsuit. We expect for you to come to us with any questions or concerns that you may have. We want you to be honest and responsive with us so that we can best prepare you for any possible depositions.'
        },
        {
            question: "How will I be kept informed of my case ",
            body: 'We know that you have a busy schedule and yet want to stay informed on your case proceedings. We will keep you informed as to any important updates in your case so that you are well up-to-date through your email. We are here to support you and take some stress away by keeping track of all of the detailed proceedings in your case.'
        },
        {
            question: "How long does a legal case take",
            body: 'The length of time that a legal proceeding can take varies greatly from case to case due to the very unique facts of each case. Many factors are not within our hands and often lay within the scope of the court\'s schedule. Multiple developments during a proceeding can contribute to speeding up or delaying a conclusion for a case. We ensure that all deadlines are met on our part to ensure as speedy a process on your behalf as possible.'
        },
        {
            question: "Do you charge for consultations",
            body: 'We want to ensure that our clients are well informed on their legal rights. Therefore, we offer free consultations to our clients and potential clients.'
        },
        {
            question: "What will the legal fee cost me",
            body: 'We are committed to providing you with the most cost effective legal representation. We can arrange hourly, contingency, and flat fee agreements.'
        },
        {
            question: "What do I receive in exchange for your attorney's fee",
            body: 'In exchange for our attorney\'s fee your case will receive the professional attention from our attorneys who are experienced in handling claims at all stages of litigation. Our mission is to provide our clients with the most potent , proficient, and principled legal services possible.'
        },
    ];
    res.render('faq', {
        title: 'FAQ',
        accordions: accordions,
    })
})

app.get('/blog', (req, res) => {
    const blogs = [
        {   likes: '35',
            title: 'What is Probate?', img_url: 'img/blogImg.jpg',
            body: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis ariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis '
        },
        {   likes: '48',
            title: 'Handling Police brutality', img_url: 'img/police.png',
            body: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis ariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis'
        },
        {   likes: '45',
            title: 'handling domestic violence', img_url: 'img/violence.png',
            body: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis ariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis'
        },
        {   likes: '76',
            title: 'power of a jury', img_url: 'img/litigation.jpg',
            body: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis ariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis sit amet,<br> consectetur adipisicing elit. Pariatur, reiciendis'
        },
        {   likes: '80',
            title: 'a plea for litigation', img_url: 'img/envelope.jpg',
            body: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis sit amet, consectetur adipisicing elit. Pariatur, reiciendis'
        },
        {   likes: '50',
            title: 'wrongful detention', img_url: 'img/criminal.png',
            body: 'Justice is for people that have justice without justice because justice is for people without justice Justice is for people that have justice without justice because justice is for people without justice Justice is for people that have justice without justice <br>  because justice is for people without justice Justice is for people that have justice without justice because justice is for people without justice Justice is for people that have justice without ju'
        },
    ]

    res.render('blog', {
        title: 'Blog',
        blogs: blogs,
        like: 'fa fa-thumbs-up',
        love: 'fa fa-heart',
        views: 'fa fa-retweet',
    })
})
app.use((req, res) => {
  res.status(404).render("error", {
    hero_title: "404!!! NOT FOUND",
    hero_subtitle: "The page you are looking for is NOT available",
  });
});
app.use(() => {
  console.error(err.stack);
  res.status(500).render("error", {
    hero_title: "Ops 500 Internal Server Error",
    hero_subtitle: "There is a server error from our end",
  });
});

// app.use( (req, res)=> {
//     if(res.status(500)){
//         res.send('sorry!! there is an internal problem with your route')
//     }
// });



app.listen(process.env.port || +port);

console.log('Server is running at Port ' + port);