import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { UserService } from '../services/UserService';
import { globalStyles } from '../utils/globalStyles';

export default function ProfileScreen() {
    const { user } = useAuth();
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [battingStyle, setBattingStyle] = useState('');
    const [bowlingStyle, setBowlingStyle] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        if (user) {
            const profile = await UserService.getUserProfile(user.uid);
            if (profile) {
                setName(profile.name || '');
                setAge(profile.age || '');
                setBattingStyle(profile.battingStyle || '');
                setBowlingStyle(profile.bowlingStyle || '');
            }
            setLoading(false);
        }
    };

    const handleSave = async () => {
        try {
            const data = { name, age, battingStyle, bowlingStyle };
            await UserService.createUserProfile(user.uid, data);
            Alert.alert("Success", "Profile updated successfully!");
        } catch (error) {
            Alert.alert("Error", "Failed to update profile.");
        }
    };

    if (loading) return <View style={globalStyles.container}><Text>Loading...</Text></View>;

    return (
        <ScrollView contentContainerStyle={globalStyles.container}>
            <View style={globalStyles.card}>
                <Text style={globalStyles.title}>Edit Profile</Text>

                <Text style={globalStyles.subtitle}>Name</Text>
                <TextInput style={globalStyles.input} value={name} onChangeText={setName} placeholder="Enter Name" />

                <Text style={globalStyles.subtitle}>Age</Text>
                <TextInput style={globalStyles.input} value={age} onChangeText={setAge} placeholder="Enter Age" keyboardType="numeric" />

                <Text style={globalStyles.subtitle}>Batting Style</Text>
                <TextInput style={globalStyles.input} value={battingStyle} onChangeText={setBattingStyle} placeholder="e.g. Right Hand Bat" />

                <Text style={globalStyles.subtitle}>Bowling Style</Text>
                <TextInput style={globalStyles.input} value={bowlingStyle} onChangeText={setBowlingStyle} placeholder="e.g. Right Arm Fast" />

                <TouchableOpacity style={globalStyles.button} onPress={handleSave}>
                    <Text style={globalStyles.buttonText}>Save Profile</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}
