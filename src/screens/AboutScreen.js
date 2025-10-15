import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image } from 'react-native';
import { COLORS } from '../theme/theme';

// ✅ Import the logo
import Logo from '../../assets/logo.png';

export default function AboutScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Logo */}
      <Image source={Logo} style={styles.logo} resizeMode="contain" />

      {/* Title */}
      <Text style={styles.title}>PGS Music Club</Text>

      <Text style={styles.paragraph}>
        Established in 2023, the PGS Music Club is a vibrant community of music enthusiasts at PGS. 
        The club is run by a team of dedicated core members who organize events, jam sessions, 
        and workshops to nurture musical talent and creativity among students.
      </Text>

      <Text style={styles.paragraph}>
        Our mission is to create a platform where students can explore music, perform, collaborate, 
        and celebrate the power of rhythm. Whether you are a seasoned performer or a beginner, 
        the PGS Music Club welcomes everyone who shares a passion for music.
      </Text>

      <Text style={styles.subTitle}>Infamous Events</Text>
      <Text style={styles.paragraph}>
        🎤 <Text style={{fontWeight:'700'}}>Acoustic Eve:</Text> A soulful evening of unplugged performances 
        featuring student musicians and special guests. A cozy night of melodies and good vibes.
      </Text>
      <Text style={styles.paragraph}>
        🌳 <Text style={{fontWeight:'700'}}>Chautari Session:</Text> A relaxed outdoor jam session under the tree, 
        perfect for spontaneous music, collaborations, and laughter.
      </Text>
      <Text style={styles.paragraph}>
        🎉 <Text style={{fontWeight:'700'}}>Presidential Gala:</Text> An elegant evening with performances, awards, 
        and celebrations honoring outstanding talent and contributions to the club.
      </Text>
      <Text style={styles.paragraph}>
        🌈 <Text style={{fontWeight:'700'}}>Holi Fest:</Text> A vibrant celebration of music, colors, dance, 
        and unity — bringing the campus together in a playful and musical spirit.
      </Text>
      <Text style={styles.paragraph}>
        🎶 <Text style={{fontWeight:'700'}}>Pre-stival:</Text> A lively pre-festival warm-up featuring student bands, 
        guest performers, and a joyous atmosphere to kick off the festival season.
      </Text>

      <Text style={styles.paragraph}>
        Join us, experience the rhythm, and become part of our ever-growing musical family at PGS!
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: COLORS.beige,
    alignItems: 'center', // center logo and text
  },
  logo: {
    width: 160,
    height: 160,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.blue,
    marginBottom: 12,
    textAlign: 'center',
  },
  subTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.blue,
    marginTop: 20,
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
    marginBottom: 12,
    textAlign: 'center', // center text to match logo
  },
});
