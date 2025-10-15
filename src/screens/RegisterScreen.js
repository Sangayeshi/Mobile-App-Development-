import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, Image } from 'react-native';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { ref, set } from 'firebase/database';
import { auth, db } from '../utils/firebase';
import { COLORS } from '../theme/theme';

import Logo from '../../assets/logo.png';

export default function RegisterScreen({ navigation }) {
  const [studentId, setStudentId] = useState('');
  const [fullName, setFullName] = useState('');
  const [faculty, setFaculty] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    // Check that all fields are filled
    if (!studentId || !fullName || !faculty || !phone || !password) {
      return Alert.alert('Error', 'Please fill all inputs to register');
    }

    // Validate phone number (10 digits)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      return Alert.alert('Error', 'Phone number must be 10 digits');
    }

    try {
      const email = `${studentId}@pgs.edu`;
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await updateProfile(user, { displayName: fullName });

      await set(ref(db, `users/${user.uid}`), {
        uid: user.uid,
        studentId,
        fullName,
        faculty,
        phone,
        email,
        member: true,
        createdAt: Date.now()
      });

      Alert.alert('Welcome!', `Welcome, ${fullName}! Stay tuned for upcoming events and jams.`);
      navigation.replace('Home');
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Image source={Logo} style={styles.logo} resizeMode="contain" />

      {/* App Name */}
      <Text style={styles.appName}>PGS Music Club</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>Register Here ⬇️</Text>

      {/* Inputs */}
      <TextInput
        placeholder="Student ID"
        style={styles.input}
        onChangeText={setStudentId}
        value={studentId}
      />
      <TextInput
        placeholder="Full Name"
        style={styles.input}
        onChangeText={setFullName}
        value={fullName}
      />
      <TextInput
        placeholder="Faculty"
        style={styles.input}
        onChangeText={setFaculty}
        value={faculty}
      />
      <TextInput
        placeholder="Phone Number"
        style={styles.input}
        keyboardType="numeric"
        maxLength={10}
        onChangeText={setPhone}
        value={phone}
      />
      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        onChangeText={setPassword}
        value={password}
      />

      {/* Register Button */}
      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>

      {/* Login Link */}
      <TouchableOpacity
        style={styles.loginContainer}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.loginText}>Already have an account? Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor: COLORS.beige,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30
  },
  logo: {
    width: 160,
    height: 160,
    marginBottom: 20,
  },
  appName: {
    fontSize: 36,
    fontWeight: '700',
    color: COLORS.blue,
    textAlign: 'center',
    marginBottom: 6,
    fontFamily: 'serif'
  },
  subtitle: {
    fontSize: 18,
    color: COLORS.blue,
    letterSpacing: 1.2,
    marginBottom: 20,
    textAlign: 'center',
    fontFamily: 'serif'
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginVertical: 8,
    backgroundColor: '#fff'
  },
  button: {
    width: '100%',
    backgroundColor: COLORS.blue,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16
  },
  loginContainer: {
    marginTop: 16,
    alignItems: 'center'
  },
  loginText: {
    color: COLORS.blue,
    fontWeight: '500'
  }
});
