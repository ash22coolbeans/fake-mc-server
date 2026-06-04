const WebSocket = require('ws');

const wss = new WebSocket.Server({
    port: 3000
});

const worldChanges = [];

wss.on('connection', (ws) => {

    console.log('Player connected');

    ws.send(JSON.stringify({
        type: 'world_sync',
        changes: worldChanges
    }));

    ws.on('message', (message) => {

        let data;

        try {
            data = JSON.parse(message);
        } catch (err) {
            return;
        }

        worldChanges.push(data);

        wss.clients.forEach(client => {

            if (
                client.readyState === WebSocket.OPEN
            ) {

                client.send(
                    JSON.stringify(data)
                );

            }

        });

    });

    ws.on('close', () => {
        console.log('Player disconnected');
    });

});

console.log(
    'Voxel server running on ws://localhost:3000'
);