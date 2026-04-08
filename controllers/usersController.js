exports.getProcessedUsers = async (req, res) => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        
        let processedUsers = data.map(user => ({
            id: user.id,
            nombre: user.name,
            email: user.email,
            ciudad: user.address?.city || 'Desconocida'
        }));
        
        const { ciudad } = req.query;
        if (ciudad) {
            processedUsers = processedUsers.filter(user => 
                user.ciudad.toLowerCase().includes(ciudad.toLowerCase())
            );
        }
        
        res.json(processedUsers);
        
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ error: 'Error al consumir datos externos' });
    }
};
