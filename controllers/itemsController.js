const fs = require('fs');
const path = require('path');

const dataFilePath = path.join(__dirname, '..', 'data', 'items.json');

const readItems = () => {
    try {
        const data = fs.readFileSync(dataFilePath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

const writeItems = (items) => {
    fs.writeFileSync(dataFilePath, JSON.stringify(items, null, 2), 'utf-8');
};

exports.getAllItems = (req, res) => {
    const items = readItems();
    res.json(items);
};

exports.getItemById = (req, res) => {
    const items = readItems();
    const item = items.find(i => i.id === req.params.id);
    
    if (!item) {
        return res.status(404).json({ error: 'Recurso no encontrado' });
    }
    
    res.json(item);
};

exports.createItem = (req, res) => {
    const { nombre, descripción } = req.body;
    
    if (!nombre || !descripción) {
        return res.status(400).json({ error: 'Datos inválidos. Debes proveer nombre y descripción.' });
    }
    
    const items = readItems();
    const newItem = {
        id: Date.now().toString(),
        nombre,
        descripción
    };
    
    items.push(newItem);
    writeItems(items);
    
    res.status(201).json(newItem);
};

exports.updateItem = (req, res) => {
    const { nombre, descripción } = req.body;
    
    if (!nombre || !descripción) {
        return res.status(400).json({ error: 'Datos inválidos. Debes proveer nombre y descripción.' });
    }
    
    const items = readItems();
    const index = items.findIndex(i => i.id === req.params.id);
    
    if (index === -1) {
        return res.status(404).json({ error: 'Recurso no encontrado' });
    }
    
    items[index] = {
        ...items[index],
        nombre,
        descripción
    };
    
    writeItems(items);
    
    res.json(items[index]);
};

exports.deleteItem = (req, res) => {
    const items = readItems();
    const index = items.findIndex(i => i.id === req.params.id);
    
    if (index === -1) {
        return res.status(404).json({ error: 'Recurso no encontrado' });
    }
    
    items.splice(index, 1);
    writeItems(items);
    
    res.json({ message: 'Recurso eliminado correctamente' });
};
