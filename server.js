const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static('public'));

app.post('/api/save', (req, res) => {
    const data = req.body;
    const filePath = path.join(__dirname, 'minutes.json');

    fs.writeFile(filePath, JSON.stringify(data, null, 2), (err) => {
        if (err) {
            console.error('Error saving file:', err);
            res.status(500).json({ status: 'error', message: 'Failed to save minutes.' });
        } else {
            console.log('Minutes saved successfully.');
            res.json({ status: 'success', message: 'Minutes saved successfully.' });
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
