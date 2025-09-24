const express = require('express');
const port = 5000;

const details = [
    {
        
        username: 'Emma', 
        number: '078 871 4546',
        email: 'Emmalewisthomas123@gmail.com',
        favouritecolor: 'white',
        date: '2025-9-24',
    },
     {  
        username: 'Ted', 
        number: '078 871 4546',
        email: 'Teddy123@gmail.com',
        favouritecolor: 'orange',
        date: '2025-10-24',
    },
    {    
        username: 'Pete', 
        number: '078 871 4546',
        email: 'Peterthomas123@gmail.com',
        favouritecolor: 'blue',
        date: '2025-11-24',
    },
]

const app = express();


//get all ideas
app.get('/api/details', (req, res) => { 
    res.json({success: true, data: details});
});

// Get a single detail by username
app.get('/api/details/:username', (req, res) => { 
    const usernameParam = req.params.username.toLowerCase();
    const detail = details.find((d) => d.username.toLowerCase() === usernameParam);

    if (!detail) {
        return res.status(404).json({ success: false, error: 'User not found' });
    }

    res.json({ success: true, data: detail });
});

app.listen(port, () => console.log(`Server listening on port ${port}`));
