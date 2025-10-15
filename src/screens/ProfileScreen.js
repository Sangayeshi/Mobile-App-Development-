import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../utils/firebase';
import { COLORS } from '../theme/theme';

export default function ProfileScreen({ navigation }) {
  const user = auth.currentUser;
  const name = user?.displayName || 'Student';
  const studentId = user?.email?.split('@')[0] || 'N/A';

  const handleLogout = async () => {
    try {
      await signOut(auth);
      Alert.alert('Logged out', 'You have been successfully logged out.');
      navigation.replace('Home');
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🎵 PGS Music Club</Text>
      <Text style={styles.title}>My Profile</Text>

      <View style={styles.card}>
        <Text style={styles.info}>👤 Name: {name}</Text>
        <Text style={styles.info}>🪪 Student ID: {studentId}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.beige,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    fontSize: 30,
    color: COLORS.blue,
    fontWeight: '700',
    marginBottom: 10,
    fontFamily: 'serif',
  },
  title: {
    fontSize: 22,
    color: '#333',
    marginBottom: 20,
    fontFamily: 'serif',
  },
  card: {
    backgroundColor: '#fff',
    width: '85%',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 30,
  },
  info: {
    fontSize: 16,
    marginVertical: 6,
    color: '#444',
    textAlign: 'left',
  },
  button: {
    backgroundColor: COLORS.blue,
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
