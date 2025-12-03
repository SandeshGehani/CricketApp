import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { globalStyles } from '../utils/globalStyles';

export default function HomeScreen({ navigation }) {
    const { logout, user } = useAuth();

    return (
        <View style={globalStyles.container}>
            <View style={globalStyles.card}>
                <Text style={globalStyles.title}>SandeshJoApp</Text>
                <Text style={{ textAlign: 'center', marginBottom: 20, color: '#666' }}>Welcome, {user?.email}!</Text>

                <TouchableOpacity style={globalStyles.button} onPress={() => navigation.navigate('CreateMatch')}>
                    <Text style={globalStyles.buttonText}>Create New Match</Text>
                </TouchableOpacity>

                <TouchableOpacity style={globalStyles.secondaryButton} onPress={() => navigation.navigate('Profile')}>
                    <Text style={globalStyles.secondaryButtonText}>My Profile</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[globalStyles.secondaryButton, { borderColor: 'red' }]} onPress={logout}>
                    <Text style={[globalStyles.secondaryButtonText, { color: 'red' }]}>Logout</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
