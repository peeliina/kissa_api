const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(express.json());

function readCats() {
  const data = fs.readFileSync('cats.json');
  return JSON.parse(data);
}

function writeCats(data) {
  fs.writeFileSync('cats.json', JSON.stringify(data, null, 2));
}

app.get('/cats', (req, res) => {
  const cats = readCats();
  res.json(cats);
});

app.get('/cats/:id', (req, res) => {
  const cats = readCats();
  const cat = cats.find(c => c.id === parseInt(req.params.id));
  if (!cat) {
    return res.status(404).json({ message: "Kissaa ei löytynyt" });
  }
  res.json(cat);
});

app.post('/cats', (req, res) => {
  const cats = readCats();
  const newCat = {
    id: cats.length ? Math.max(...cats.map(c => c.id)) + 1 : 1,
    ...req.body
  };
  cats.push(newCat);
  writeCats(cats);
  res.status(201).json(newCat);
});

app.put('/cats/:id', (req, res) => {
  const cats = readCats();
  const index = cats.findIndex(c => c.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Kissaa ei löytynyt" });
  }
  cats[index] = { ...cats[index], ...req.body };
  writeCats(cats);
  res.json(cats[index]);
});

app.delete('/cats/:id', (req, res) => {
  const cats = readCats();
  const index = cats.findIndex(c => c.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Kissaa ei löytynyt" });
  }
  const deleted = cats.splice(index, 1);
  writeCats(cats);
  res.json({ message: "Kissa poistettu", cat: deleted[0] });
});

app.get('/cats/breed/:breed', (req, res) => {
  const cats = readCats();
  const breed = req.params.breed.toLowerCase();
  const filtered = cats.filter(c => c.breed.toLowerCase() === breed);
  res.json(filtered);
});

app.listen(PORT, () => {
  console.log(`Kissa-API pyörii osoitteessa http://localhost:${PORT}`);
});
