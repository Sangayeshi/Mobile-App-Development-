import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Image,
} from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../utils/firebase';
import { COLORS } from '../theme/theme';

// ✅ Correct and clean path
import Logo from '../../assets/logo.png';

export default function LoginScreen({ navigation }) {
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!studentId || !password)
      return Alert.alert('Error', 'Student ID and password are required');
    try {
      const email = `${studentId}@pgs.edu`;
      await signInWithEmailAndPassword(auth, email, password);
      Alert.alert('Success', 'Logged in successfully!');
      navigation.replace('Home');
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={Logo} style={styles.logo} resizeMode="contain" />

      <Text style={styles.appName}>PGS Music Club</Text>
      <Text style={styles.subtitle}>Feel the Beat. Join the Club</Text>

      <Text style={styles.loginLabel}>Login</Text>

      <TextInput
        placeholder="Student ID"
        style={styles.input}
        onChangeText={setStudentId}
        value={studentId}
      />
      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        onChangeText={setPassword}
        value={password}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.registerContainer}
        onPress={() => navigation.navigate('Register')}
      >
        <Text style={styles.registerText}>Not a member? Register</Text>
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
    paddingHorizontal: 30,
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
    fontFamily: 'serif',
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.blue,
    letterSpacing: 1.2,
    marginBottom: 20,
    textAlign: 'center',
    fontFamily: 'serif',
  },
  loginLabel: {
    fontSize: 20,
    fontWeight: '500',
    color: COLORS.blue,
    marginBottom: 20,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginVertical: 8,
    backgroundColor: '#fff',
  },
  button: {
    width: '100%',
    backgroundColor: COLORS.blue,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  registerContainer: {
    marginTop: 16,
    alignItems: 'center',
  },
  registerText: {
    color: COLORS.blue,
    fontWeight: '500',
  },
});
