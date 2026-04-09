const express = require('express');
const router = express.Router();
const Questions = [

    {
        id: 1,
        title: 'Templating with pug',
        body: 'Blog post 1'
    },

    {
        id: 2,
        title: 'React: Starting from the Bottom',
        body: 'Blog post 2'
    },

    {
        id: 3,
        title: 'Node.js Streams',
        body: 'Blog post 3'
    },

    {
        id: 4,
        title: 'Node.js Events',
        body: 'Blog post 4'
    }

]


// Returns a list of FAQ to the view.


