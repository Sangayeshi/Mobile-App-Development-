import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { ref, onValue } from 'firebase/database';
import { db } from '../utils/firebase';
import { COLORS } from '../theme/theme';

const eventIcons = {
  'Acoustic Eve': '🎸',
  'Chautari Session': '🎤',
  'Presidential Gala': '🎩',
  'Holi Fest': '🌈',
  'Pre-stival': '🎶',
};

export default function HomeScreen({ navigation }) {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const eventsRef = ref(db, 'events');
    const unsubscribe = onValue(eventsRef, snapshot => {
      const data = snapshot.val() || {};
      const list = Object.keys(data).map(key => ({ id: key, ...data[key] }));
      setEvents(list);
    });
    return () => unsubscribe();
  }, []);

  const defaultEvents = [
    { id: '1', title: 'Acoustic Eve' },
    { id: '2', title: 'Chautari Session' },
    { id: '3', title: 'Presidential Gala' },
    { id: '4', title: 'Holi Fest' },
    { id: '5', title: 'Pre-stival' },
  ];

  const displayEvents = events.length > 0 ? events : defaultEvents;

  return (
    <View style={styles.container}>
      {/* Top Space */}
      <View style={{ height: 60 }} />

      {/* App Name */}
      <Text style={styles.appName}>PGS Music Club</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>Club Activities & Events</Text>

      {/* About Us Button (Top) */}
      
      {/* Event Boxes */}
      <FlatList
        data={displayEvents}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.eventBox}
            onPress={() => navigation.navigate('EventDetail', { event: item })}
            activeOpacity={0.8}
          >
            <Text style={styles.eventIcon}>{eventIcons[item.title] || '🎵'}</Text>
            <Text style={styles.eventText}>{item.title}</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContainer}
        ListFooterComponent={
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.profileButton}
              onPress={() => navigation.navigate('Profile')}
            >
              <Text style={styles.profileText}>👤 Profile</Text>
            </TouchableOpacity>
            <Text style={styles.editProfileText}>Edit Your Profile</Text>

            {/* About Us Button (Footer) */}
            <TouchableOpacity
              style={[styles.profileButton, styles.aboutButtonFooter]}
              onPress={() => navigation.navigate('About')}
            >
              <Text style={[styles.profileText, { color: COLORS.blue }]}>ℹ️ About Us</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
}

const BOX_HEIGHT = 80;
const BOX_WIDTH = 300;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.beige,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 20,
  },
  appName: {
    fontSize: 36,
    fontWeight: '700',
    color: COLORS.blue,
    textAlign: 'center',
    fontFamily: 'serif',
    marginBottom: 6,
    marginTop: 40,
  },
  subtitle: {
    fontSize: 18,
    color: COLORS.blue,
    letterSpacing: 1.2,
    textAlign: 'center',
    fontFamily: 'serif',
    marginBottom: 10,
  },
  aboutButtonTop: {
    marginBottom: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: COLORS.blue,
    borderRadius: 10,
  },
  aboutButtonText: {
    color: COLORS.blue,
    fontWeight: '500',
    textAlign: 'center',
  },
  listContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  eventBox: {
    width: BOX_WIDTH,
    height: BOX_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  eventIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  eventText: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.blue,
    textAlign: 'center',
    flexShrink: 1,
  },
  footer: {
    marginTop: 30,
    alignItems: 'center',
  },
  profileButton: {
    backgroundColor: COLORS.blue,
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
  profileText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  editProfileText: {
    color: COLORS.blue,
    fontSize: 14,
    fontWeight: '500',
  },
  aboutButtonFooter: {
    backgroundColor: COLORS.beige,
    borderWidth: 1,
    borderColor: COLORS.blue,
    marginTop: 12,
  },
});
