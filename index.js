const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios'); // נשתמש בו בהמשך כדי לדבר חזרה עם מנדיי

const app = express();
app.use(bodyParser.json());

const PORT = process.env.PORT || 3000;

// נקודת הקצה (Endpoint) שאליה מנדיי ישלחו הודעות
app.post('/webhook', (req, res) => {
    // 1. אישור ראשוני מול מנדיי (קורה רק פעם אחת כשמגדירים את האוטומציה)
    if (req.body.challenge) {
        return res.status(200).send(req.body);
    }

    // 2. קבלת הנתונים מהאירוע
    const event = req.body.event;
    console.log("Received event from monday:", event);

    // כאן נכתוב בהמשך את הלוגיקה שלך (למשל: אם סטטוס השתנה ל-X, תעשה Y)
    
    res.status(200).send({}); 
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});