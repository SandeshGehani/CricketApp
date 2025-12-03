import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebaseConfig';

export const UserService = {
    createUserProfile: async (uid, data) => {
        try {
            await setDoc(doc(db, "players", uid), {
                ...data,
                createdAt: new Date(),
                careerStats: {
                    matches: 0,
                    runs: 0,
                    wickets: 0,
                    highestScore: 0,
                    bestBowling: "0/0"
                }
            });
        } catch (error) {
            console.error("Error creating user profile: ", error);
            throw error;
        }
    },

    getUserProfile: async (uid) => {
        try {
            const docRef = doc(db, "players", uid);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                return docSnap.data();
            } else {
                return null;
            }
        } catch (error) {
            console.error("Error getting user profile: ", error);
            throw error;
        }
    },

    updateUserProfile: async (uid, data) => {
        try {
            const docRef = doc(db, "players", uid);
            await updateDoc(docRef, data);
        } catch (error) {
            console.error("Error updating user profile: ", error);
            throw error;
        }
    }
};
