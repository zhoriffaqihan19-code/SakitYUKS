const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'registrations.json');
const MAX_HISTORY_ITEMS = 20;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

function normalizeRegistrations(data = []) {
    if (!Array.isArray(data)) return [];

    const seen = new Set();
    const cleaned = [];

    data.forEach((item) => {
        if (!item || typeof item !== 'object') return;

        const normalized = {
            id: item.id ?? Date.now() + Math.random(),
            tgl: String(item.tgl ?? '').trim(),
            nama: String(item.nama ?? '').trim(),
            kelas: String(item.kelas ?? '').trim(),
            keluhan: String(item.keluhan ?? '').trim(),
            status: String(item.status ?? '').trim()
        };

        if (!normalized.nama || !normalized.kelas || !normalized.keluhan) return;
        if (normalized.nama.toLowerCase() === 'zhorif faqihan nugroho') return;

        const uniqueKey = `${normalized.id}|${normalized.tgl}|${normalized.nama}|${normalized.kelas}|${normalized.keluhan}|${normalized.status}`;

        if (seen.has(uniqueKey)) return;

        seen.add(uniqueKey);
        cleaned.push(normalized);
    });

    return cleaned
        .sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0))
        .slice(0, MAX_HISTORY_ITEMS);
}

function loadData() {
    try {
        const file = fs.readFileSync(DATA_FILE, 'utf-8');
        return normalizeRegistrations(JSON.parse(file));
    } catch (error) {
        return [];
    }
}

function saveData(data) {
    const safeData = normalizeRegistrations(data);
    fs.writeFileSync(DATA_FILE, JSON.stringify(safeData, null, 2), 'utf-8');
}

app.get('/api/registrations', (req, res) => {
    res.json(loadData());
});

app.post('/api/registrations', (req, res) => {
    const { nama, kelas, keluhan, status, tgl } = req.body;

    if (!nama || !kelas || !keluhan) {
        return res.status(400).json({ error: 'Nama, kelas, dan keluhan wajib diisi.' });
    }

    const data = loadData();
    const entry = {
        id: Date.now(),
        tgl: tgl || new Date().toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }).replace('.', ''),
        nama: String(nama).trim(),
        kelas: String(kelas).trim(),
        keluhan: String(keluhan).trim(),
        status: String(status || 'Istirahat').trim()
    };

    const finalData = normalizeRegistrations([entry, ...data]);
    saveData(finalData);

    res.status(201).json(entry);
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
