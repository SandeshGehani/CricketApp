import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Alert } from 'react-native';
import { useScoring } from '../hooks/useScoring';
import { globalStyles } from '../utils/globalStyles';

export default function ScoringScreen({ route }) {
    const { matchId } = route.params;
    const {
        match,
        striker, setStriker,
        nonStriker, setNonStriker,
        bowler, setBowler,
        totalRuns,
        wickets,
        overs,
        ballsInOver,
        recordBall
    } = useScoring(matchId);

    if (!match) return <Text>Loading...</Text>;

    const handleShare = () => {
        Alert.alert("Share Match", `Share this link: http://localhost:5000/match/${matchId}`);
    };

    return (
        <ScrollView contentContainerStyle={globalStyles.container}>
            <View style={globalStyles.card}>
                <Text style={globalStyles.title}>{match.title}</Text>
                <TouchableOpacity style={globalStyles.secondaryButton} onPress={handleShare}>
                    <Text style={globalStyles.secondaryButtonText}>Share Match Link</Text>
                </TouchableOpacity>
                <Text style={{ fontSize: 48, fontWeight: 'bold', textAlign: 'center', marginVertical: 20, color: '#333' }}>
                    {totalRuns}/{wickets} <Text style={{ fontSize: 24, color: '#666' }}>({overs}.{ballsInOver})</Text>
                </Text>
            </View>

            <View style={globalStyles.card}>
                <Text style={globalStyles.subtitle}>Current Players</Text>
                <TextInput style={globalStyles.input} placeholder="Striker Name" value={striker} onChangeText={setStriker} />
                <TextInput style={globalStyles.input} placeholder="Non-Striker Name" value={nonStriker} onChangeText={setNonStriker} />
                <TextInput style={globalStyles.input} placeholder="Bowler Name" value={bowler} onChangeText={setBowler} />
            </View>

            <View style={globalStyles.card}>
                <Text style={globalStyles.subtitle}>Scoring Controls</Text>
                <Text style={{ marginBottom: 5, fontWeight: 'bold' }}>Runs</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 15 }}>
                    {[0, 1, 2, 3, 4, 6].map(run => (
                        <TouchableOpacity
                            key={run}
                            style={[globalStyles.button, { width: 50, height: 50, justifyContent: 'center', backgroundColor: '#28a745' }]}
                            onPress={() => recordBall(run, null, null)}
                        >
                            <Text style={globalStyles.buttonText}>{run}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={{ marginBottom: 5, fontWeight: 'bold' }}>Extras / Wicket</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                    <TouchableOpacity style={[globalStyles.button, { backgroundColor: '#ffc107' }]} onPress={() => recordBall(1, 'wide', null)}>
                        <Text style={globalStyles.buttonText}>Wide</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[globalStyles.button, { backgroundColor: '#ffc107' }]} onPress={() => recordBall(1, 'no-ball', null)}>
                        <Text style={globalStyles.buttonText}>No Ball</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[globalStyles.button, { backgroundColor: '#dc3545' }]} onPress={() => recordBall(0, null, 'bowled')}>
                        <Text style={globalStyles.buttonText}>Wicket</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
}
