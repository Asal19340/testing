const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());

let part1 = '';
let part2 = '';
let finalCode = '';

const SERVER_URL = 'http://localhost:3000/callback';
const API_URL = 'https://test.icorp.uz/interview.php';

app.post('/callback', (req, res) => {
    console.log('Ikkinchi kod qabul qilindi:', req.body);
    part2 = req.body.part2;
    res.sendStatus(200);

    if (part1 && part2) {
        finalCode = part1 + part2;
        console.log('\n Birlashtirilgan kod:', finalCode);
        getFinalMessage();
    }
});

async function startProcess() {
    try {
        console.log('Birlamchi POST yuborilmoqda...');
        const response = await axios.post(API_URL, {
            msg: 'Salom dunyo',
            url: SERVER_URL,
        });

        console.log('Birinchi kod qabul qilindi:', response.data);
        part1 = response.data.part1;
    } catch (error) {
        console.error('POST xatosi:', error.response?.data || error.message);
    }
}

async function getFinalMessage() {
    try {
        const response = await axios.get(`${API_URL}?code=${finalCode}`);
        console.log('\n Yakuniy natija:');
        console.log('Xabar:', response.data.message);
        console.log('Kod:', finalCode);
        process.exit(0);
    } catch (error) {
        console.error('GET xatosi:', error.response?.data || error.message);
    }
}
app.listen(3000, () => {
    console.log('Server http://localhost:3000 da ishlayapti');
    startProcess();
});