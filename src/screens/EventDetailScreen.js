import React from 'react';
import { View, Text, StyleSheet, Alert, ScrollView } from 'react-native';
import { ref, push, get } from 'firebase/database';
import { db, auth } from '../utils/firebase';
import { COLORS } from '../theme/theme';

export default function EventDetailScreen({ route }) {
  const { event } = route.params;

  const eventDetails = {
    'Acoustic Eve': { date: 'October 20, 2025', time: '3 PM onwards', location: 'PGS Auditorium', description: 'A soothing evening featuring unplugged performances...' },
    'Chautari Session': { date: 'November 5, 2025', time: '1 PM - 4 PM', location: 'School Courtyard (Chautari)', description: 'A relaxed jam session under the tree...' },
    'Presidential Gala': { date: 'December 10, 2025', time: '6 PM - 9 PM', location: 'PGS Main Hall', description: 'An elegant night of performances, awards...' },
    'Holi Fest': { date: 'March 17, 2026', time: '10 AM onwards', location: 'PGS Playground', description: 'Celebrate Holi with colors, rhythm, and beats...' },
    'Pre-stival': { date: 'April 25, 2026', time: '2 PM - 6 PM', location: 'Open Amphitheatre', description: 'A pre-festival warm-up featuring student bands...' },
  };

  const details = eventDetails[event.title] || {};

  const handleSignup = async (role) => {
    try {
      const user = auth.currentUser;

      if (!user) {
        Alert.alert('Error', 'Please log in to sign up for an event.');
        return;
      }

      const studentId = user.email ? user.email.split('@')[0] : 'Unknown';
      const name = user.displayName || studentId;

      // Get phone number from user database
      const userSnapshot = await get(ref(db, `users/${user.uid}`));
      const userData = userSnapshot.val();
      const phone = userData?.phone || 'N/A';

      // Store signup in database including phone
      await push(ref(db, `event_signups/${event.title}/${role}`), {
        name,
        studentId,
        phone,
        role,
        eventTitle: event.title,
        createdAt: new Date().toISOString(),
      });

      Alert.alert('Success', `Signed up as ${role}!`);
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.info}>{details.date}</Text>
      <Text style={styles.info}>{details.time}</Text>
      <Text style={styles.info}>{details.location}</Text>
      <Text style={styles.description}>{details.description}</Text>

      <Text style={styles.signupLabel}>Tap a role to sign up:</Text>
      <Text style={styles.signup} onPress={() => handleSignup('Performer')}>
        🎤 Sign Up as Performer
      </Text>
      <Text style={styles.signup} onPress={() => handleSignup('Volunteer')}>
        🤝 Sign Up as Volunteer
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: COLORS.beige,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.blue,
    textAlign: 'center',
    marginBottom: 10,
    fontFamily: 'serif',
  },
  info: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 4,
  },
  description: {
    fontSize: 16,
    color: '#444',
    textAlign: 'center',
    marginVertical: 16,
    lineHeight: 22,
    paddingHorizontal: 10,
  },
  signupLabel: {
    marginTop: 20,
    fontSize: 16,
    color: COLORS.blue,
    textAlign: 'center',
    marginBottom: 10,
  },
  signup: {
    fontSize: 16,
    color: '#fff',
    backgroundColor: COLORS.blue,
    padding: 12,
    borderRadius: 10,
    textAlign: 'center',
    marginVertical: 6,
    width: '80%',
  },
});
