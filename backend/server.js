const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const admin = require('firebase-admin');
// const serviceAccount = require('./path/to/serviceAccountKey.json');

dotenv.config();

// admin.initializeApp({
//   credential: admin.credential.cert(serviceAccount)
// });
// For now, we'll skip actual init as we don't have keys, but code structure is here.

const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Allow all origins for MVP
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

io.on('connection', (socket) => {
  console.log('A user connected');

  socket.on('joinMatch', (matchId) => {
    socket.join(matchId);
    console.log(`User joined match: ${matchId}`);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

app.get('/', (req, res) => {
  res.send('SandeshJoApp Backend is running!');
});

// Endpoint to get match details for sharing
app.get('/api/match/:id', async (req, res) => {
  try {
    const matchId = req.params.id;
    const db = require('firebase-admin').firestore();
    const doc = await db.collection('matches').doc(matchId).get();
    if (!doc.exists) {
      return res.status(404).send('Match not found');
    }
    res.json(doc.data());
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Endpoint to receive sync data and emit socket event
app.post('/api/match/:id/sync', async (req, res) => {
  try {
    const matchId = req.params.id;
    const data = req.body;

    // In a real app, we would save 'data' to Firestore here using admin SDK
    // const db = admin.firestore();
    // await db.collection('matches').doc(matchId).set(data, { merge: true });

    // Emit event to all clients in the match room
    io.to(matchId).emit('matchUpdate', data);

    res.status(200).send('Synced');
  } catch (error) {
    console.error(error);
    res.status(500).send(error.message);
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
