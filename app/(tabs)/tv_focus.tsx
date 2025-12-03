import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';
import { FocusablePressable } from '@/components/FocusablePressable';
import { TVRemoteHandler } from '@/components/TVRemoteHandler';
import { useTVNavigation } from '@/hooks/useFocus';

export default function FocusDemoScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const { lastEvent } = useTVNavigation();
  const [focusEvents, setFocusEvents] = useState<string[]>([]);
  const [blurEvents, setBlurEvents] = useState<string[]>([]);

  const addFocusEvent = (element: string) => {
    const event = `${element} focused - ${new Date().toLocaleTimeString()}`;
    setFocusEvents(prev => [event, ...prev.slice(0, 4)]);
  };

  const addBlurEvent = (element: string) => {
    const event = `${element} blurred - ${new Date().toLocaleTimeString()}`;
    setBlurEvents(prev => [event, ...prev.slice(0, 4)]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <TVRemoteHandler />
      
      <ScrollView style={styles.content}>
        <View style={styles.titleContainer}>
          <Text style={[styles.title, { color: colors.text }]}>TV Focus & Remote Demo</Text>
        </View>

        <Text style={[styles.subtitle, { color: colors.text }]}>
          Current Remote Event: {lastEvent || 'None'}
        </Text>

        {/* Focusable Grid Demo */}
        <View style={styles.demoSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Focus Navigation Grid</Text>
          <Text style={[styles.sectionText, { color: colors.subtitle }]}>
            Use DPAD to navigate between these focusable elements
          </Text>
          
          <View style={styles.focusGrid}>
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <FocusablePressable
                key={item}
                onFocus={() => addFocusEvent(`Button ${item}`)}
                onBlur={() => addBlurEvent(`Button ${item}`)}
                style={[styles.focusButton, { backgroundColor: colors.card }]}
                focusedStyle={styles.focusButtonFocused}
                nextFocusLeft={item === 1 ? undefined : -1}
                nextFocusRight={item === 6 ? undefined : 1}
                nextFocusUp={item <= 3 ? undefined : -3}
                nextFocusDown={item > 3 ? undefined : 3}
                hasTVPreferredFocus={item === 1}
              >
                <Text style={[styles.focusButtonText, { color: colors.text }]}>
                  Button {item}
                </Text>
                <Text style={[styles.focusHint, { color: colors.subtitle }]}>
                  Press SELECT
                </Text>
              </FocusablePressable>
            ))}
          </View>
        </View>

        {/* Event Logs */}
        <View style={styles.eventLogs}>
          <View style={styles.eventColumn}>
            <Text style={[styles.eventTitle, { color: colors.tint }]}>Focus Events</Text>
            {focusEvents.map((event, index) => (
              <Text key={index} style={[styles.eventItem, { color: colors.text }]}>
                {event}
              </Text>
            ))}
            {focusEvents.length === 0 && (
              <Text style={[styles.eventEmpty, { color: colors.subtitle }]}>
                No focus events yet
              </Text>
            )}
          </View>

          <View style={styles.eventColumn}>
            <Text style={[styles.eventTitle, { color: colors.tint }]}>Blur Events</Text>
            {blurEvents.map((event, index) => (
              <Text key={index} style={[styles.eventItem, { color: colors.text }]}>
                {event}
              </Text>
            ))}
            {blurEvents.length === 0 && (
              <Text style={[styles.eventEmpty, { color: colors.subtitle }]}>
                No blur events yet
              </Text>
            )}
          </View>
        </View>

        {/* TV Features Info */}
        <View style={styles.infoSection}>
          <Text style={[styles.infoTitle, { color: colors.text }]}>TV Features Implemented</Text>
          {[
            '✅ onFocus/onBlur events',
            '✅ DPAD navigation (up, down, left, right)',
            '✅ SELECT button handling',
            '✅ MENU button handling',
            '✅ PLAY/PAUSE button handling',
            '✅ nextFocus* directional mapping',
            '✅ hasTVPreferredFocus for initial focus',
            '✅ TVEventHandler for remote events',
            '✅ Focus styles with scale and glow effects',
            '✅ Proper focus chains and navigation'
          ].map((feature, index) => (
            <Text key={index} style={[styles.feature, { color: colors.subtitle }]}>
              {feature}
            </Text>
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
  content: {
    flex: 1,
    padding: 20,
  },
  titleContainer: {
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 30,
    fontWeight: '600',
  },
  demoSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  sectionText: {
    fontSize: 16,
    marginBottom: 20,
  },
  focusGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    justifyContent: 'space-between',
  },
  focusButton: {
    width: '48%',
    height: 120,
    borderRadius: 12,
    padding: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  focusButtonFocused: {
    backgroundColor: '#2D2D2D',
    transform: [{ scale: 1.05 }],
  },
  focusButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  focusHint: {
    fontSize: 12,
  },
  eventLogs: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 30,
  },
  eventColumn: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  eventItem: {
    fontSize: 12,
    marginBottom: 5,
    padding: 5,
    backgroundColor: 'rgba(45, 45, 45, 0.5)',
    borderRadius: 4,
  },
  eventEmpty: {
    fontSize: 14,
    fontStyle: 'italic',
  },
  infoSection: {
    marginBottom: 30,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  feature: {
    fontSize: 14,
    marginBottom: 5,
    paddingLeft: 10,
  },
});