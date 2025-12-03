import { doc, setDoc, collection, addDoc } from 'firebase/firestore';
import { db } from '../../firebaseConfig';
import { DatabaseService } from './DatabaseService';

export const SyncService = {
    syncMatch: async (matchId) => {
        try {
            const match = DatabaseService.getMatch(matchId);
            if (!match) return;

            // Sync Match Details
            await setDoc(doc(db, "matches", matchId.toString()), {
                ...match,
                lastUpdated: new Date()
            });

            // Sync Balls (In a real app, we'd only sync new balls or use a batch)
            // For MVP, we'll just update the match document with current score summary
            // Or we can add a subcollection for balls if we want detailed history online

            console.log(`Synced match ${matchId}`);
        } catch (error) {
            console.error("Sync failed:", error);
        }
    },

    syncBall: async (matchId, ballData) => {
        try {
            // Add ball to Firestore subcollection
            await addDoc(collection(db, "matches", matchId.toString(), "balls"), {
                ...ballData,
                timestamp: new Date()
            });

            // Also notify backend for real-time socket update
            // We send a simplified update payload. In reality, we might send the whole match state or just the delta.
            // For this MVP, let's just trigger a "fetch" on the client or send the ball data.
            // Let's send the ball data + current score summary if we had it.
            // Since SyncService doesn't have the full state, we might need to pass it or just send what we have.
            // Let's assume the backend just forwards whatever we send.
            await SyncService.callBackendSync(matchId, { type: 'ball', data: ballData });

        } catch (error) {
            console.error("Ball sync failed:", error);
        }
    },

    callBackendSync: async (matchId, payload) => {
        try {
            // Replace localhost with your computer's IP if running on real device
            const API_URL = 'http://10.0.2.2:5000'; // 10.0.2.2 is localhost for Android Emulator
            await fetch(`${API_URL}/api/match/${matchId}/sync`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });
        } catch (error) {
            console.error("Backend sync failed:", error);
        }
    }
};
