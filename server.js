// server.js
const express = require('express');
const axios = require('axios'); // ישמש לקריאה ל-API
const app = express();
const port = process.env.PORT || 3000;

// נשתמש במשתנה סביבה כדי לאחסן את ה-API Key הסודי
const RENDER_API_KEY = process.env.RENDER_API_KEY;

// Route שמחזיר את רשימת השירותים
app.get('/services', async (req, res) => {
    // לוודא שה-API Key קיים
    if (!RENDER_API_KEY) {
        return res.status(500).json({ error: 'RENDER_API_KEY is not set in environment variables' });
    }

    try {
        // ביצוע קריאה ל-Render API
        const response = await axios.get('https://api.render.com/v1/services', {
            headers: {
                // חובה להעביר את ה-API Key בכותרת Authorization כ-Bearer Token
                'Authorization': `Bearer ${RENDER_API_KEY}`,
            }
        });

        // שליחת התוצאה (רשימת השירותים שלך) בחזרה ללקוח
        res.json(response.data);

    } catch (error) {
        console.error('Error fetching Render services:', error.message);
        res.status(500).json({ error: 'Failed to fetch services from Render API' });
    }
});

app.get('/', (req, res) => {
    res.send('Node API is running. Try /services');
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});