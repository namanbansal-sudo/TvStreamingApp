import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';

export default function ExploreScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Discovery</Text>
      </View>
      
      <ScrollView style={styles.content}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Featured Movies</Text>
        
        <View style={styles.moviesGrid}>
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <Pressable key={item} style={styles.movieCard}>
              <View style={[styles.movieImage, { backgroundColor: colors.border }]} />
              <Text style={[styles.movieTitle, { color: colors.text }]}>Movie Title {item}</Text>
              <Text style={[styles.movieInfo, { color: colors.tabIconDefault }]}>Action • Movie</Text>
            </Pressable>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Popular Series</Text>
        <View style={styles.moviesGrid}>
          {[1, 2, 3, 4].map((item) => (
            <Pressable key={item} style={styles.movieCard}>
              <View style={[styles.movieImage, { backgroundColor: colors.border }]} />
              <Text style={[styles.movieTitle, { color: colors.text }]}>Series Title {item}</Text>
              <Text style={[styles.movieInfo, { color: colors.tabIconDefault }]}>Drama • Series</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    marginTop: 10,
  },
  moviesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  movieCard: {
    width: '48%',
    marginBottom: 20,
  },
  movieImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 10,
  },
  movieTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  movieInfo: {
    fontSize: 14,
  },
});