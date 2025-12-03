import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { DatabaseService } from '../services/DatabaseService';
import { globalStyles } from '../utils/globalStyles';

export default function CreateMatchScreen({ navigation }) {
    const [title, setTitle] = useState('');
    const [overs, setOvers] = useState('');
    const [location, setLocation] = useState('');
    const [tossWinner, setTossWinner] = useState('');
    const [decision, setDecision] = useState('bat');

    const handleCreate = () => {
        if (!title || !overs || !location) {
            Alert.alert("Error", "Please fill all fields");
            return;
        }

        try {
            const matchId = DatabaseService.createMatch({
                title,
                overs: parseInt(overs),
                location,
                date: new Date().toISOString(),
                tossWinner,
                decision
            });
            Alert.alert("Success", "Match created!", [
                { text: "OK", onPress: () => navigation.navigate('Scoring', { matchId }) }
            ]);
        } catch (error) {
            console.error(error);
            Alert.alert("Error", "Failed to create match");
        }
    };

    return (
        <ScrollView contentContainerStyle={globalStyles.container}>
            <View style={globalStyles.card}>
                <Text style={globalStyles.title}>Create Match</Text>

                <TextInput style={globalStyles.input} placeholder="Match Title" value={title} onChangeText={setTitle} />
                <TextInput style={globalStyles.input} placeholder="Overs" value={overs} onChangeText={setOvers} keyboardType="numeric" />
                <TextInput style={globalStyles.input} placeholder="Location" value={location} onChangeText={setLocation} />
                <TextInput style={globalStyles.input} placeholder="Toss Winner (Team A/B)" value={tossWinner} onChangeText={setTossWinner} />

                <Text style={globalStyles.subtitle}>Toss Decision</Text>
                <View style={globalStyles.row}>
                    <TouchableOpacity
                        style={[globalStyles.button, { flex: 1, marginRight: 5, backgroundColor: decision === 'bat' ? '#007bff' : '#ccc' }]}
                        onPress={() => setDecision('bat')}
                    >
                        <Text style={globalStyles.buttonText}>Bat</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[globalStyles.button, { flex: 1, marginLeft: 5, backgroundColor: decision === 'bowl' ? '#007bff' : '#ccc' }]}
                        onPress={() => setDecision('bowl')}
                    >
                        <Text style={globalStyles.buttonText}>Bowl</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={[globalStyles.button, { marginTop: 20 }]} onPress={handleCreate}>
                    <Text style={globalStyles.buttonText}>Start Match</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}
