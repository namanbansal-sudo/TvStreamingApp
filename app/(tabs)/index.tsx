import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
  Image,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';
import { FocusablePressable } from '@/components/FocusablePressable';
import { TVRemoteHandler } from '@/components/TVRemoteHandler';
import { contentRails, featuredContent, menuItems, ContentItem } from '@/data/mockData';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const [selectedMenu, setSelectedMenu] = useState(menuItems[0]?.id ?? 'discovery');
  const [spotlightItem, setSpotlightItem] = useState<ContentItem | null>(null);

  const filteredRails = useMemo(() => {
    if (selectedMenu === 'discovery') {
      return contentRails;
    }

    return contentRails.filter((rail) => rail.tags.includes(selectedMenu));
  }, [selectedMenu]);

  const detailPanel = spotlightItem
    ? {
        title: spotlightItem.title,
        meta: `${spotlightItem.maturityRating} • ${spotlightItem.runtime} • ${spotlightItem.year}`,
        rating: spotlightItem.rating,
        description: spotlightItem.synopsis,
        highlight: spotlightItem.genres.slice(0, 2).join(' • ') || 'Featured',
      }
    : {
        title: featuredContent.hero.title,
        meta: `${featuredContent.hero.maturityRating} • ${featuredContent.hero.runtime}`,
        rating: featuredContent.hero.rating,
        description: featuredContent.hero.synopsis,
        highlight: featuredContent.hero.tagline,
      };

  const topNav = [
    { id: 'discovery', label: 'Home' },
    { id: 'series', label: 'Series' },
    { id: 'movies', label: 'Movies' },
    { id: 'my-list', label: 'My List' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}> 
      <TVRemoteHandler />

      <View style={styles.header}>
        <Text style={[styles.logo, { color: colors.tint }]}>CineMax</Text>
        <View style={styles.nav}>
          {topNav.map((item, index) => (
            <FocusablePressable
              key={item.id}
              onPress={() => setSelectedMenu(item.id)}
              onFocus={() => setSelectedMenu(item.id)}
              style={[styles.navItemContainer, selectedMenu === item.id && styles.navItemSelected]}
              focusedStyle={styles.navItemFocused}
              hasTVPreferredFocus={index === 0}
            >
              <Text
                style={[
                  styles.navItem,
                  { color: selectedMenu === item.id ? colors.tint : colors.text },
                ]}
              >
                {item.label}
              </Text>
            </FocusablePressable>
          ))}
        </View>
      </View>

      <View style={styles.layout}>
        <View style={[styles.sidebar, { backgroundColor: colors.card, borderColor: colors.border }]}> 
          <ScrollView
            style={styles.menu}
            contentContainerStyle={styles.menuContent}
            showsVerticalScrollIndicator={false}
          >
            {menuItems.map((item, index) => {
              const showSectionLabel =
                index === 0 || menuItems[index - 1].section !== item.section;

              return (
                <View key={item.id}>
                  {showSectionLabel && (
                    <Text style={[styles.menuSection, { color: colors.subtitle }]}>
                      {item.section}
                    </Text>
                  )}
                  <FocusablePressable
                    onPress={() => setSelectedMenu(item.id)}
                    onFocus={() => setSelectedMenu(item.id)}
                    style={[styles.menuItemContainer, { backgroundColor: colors.card }]}
                    focusedStyle={[styles.menuItemFocused, { borderColor: colors.focus }]}
                    hasTVPreferredFocus={item.id === 'discovery'}
                  >
                    <Text
                      style={[
                        styles.menuItem,
                        {
                          color: selectedMenu === item.id ? colors.tint : colors.text,
                          fontWeight: selectedMenu === item.id ? '700' : '400',
                        },
                      ]}
                    >
                      {item.title}
                    </Text>
                  </FocusablePressable>
                </View>
              );
            })}
          </ScrollView>
        </View>

        <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
          <View style={styles.heroSection}>
            <ImageBackground
              source={{ uri: featuredContent.hero.artwork }}
              style={styles.heroBackground}
              imageStyle={styles.heroBackgroundImage}
            >
              <View style={[styles.heroOverlay, { backgroundColor: 'rgba(0,0,0,0.45)' }]}> 
                <Text style={[styles.heroTagline, { color: colors.subtitle }]}>
                  {featuredContent.hero.tagline}
                </Text>
                <Text style={[styles.heroTitle, { color: colors.text }]}>
                  {featuredContent.hero.title}
                </Text>
                <Text style={[styles.heroMeta, { color: colors.subtitle }]}>
                  {featuredContent.hero.maturityRating} • {featuredContent.hero.runtime} • ★ {featuredContent.hero.rating}
                </Text>
                <Text style={[styles.heroSynopsis, { color: colors.text }]} numberOfLines={3}>
                  {featuredContent.hero.synopsis}
                </Text>

                <View style={styles.heroButtons}>
                  <FocusablePressable
                    style={[styles.primaryButton, { backgroundColor: colors.tint }]}
                    focusedStyle={styles.primaryButtonFocused}
                    hasTVPreferredFocus
                  >
                    <Text style={styles.primaryButtonText}>Play</Text>
                  </FocusablePressable>

                  <FocusablePressable
                    style={[styles.secondaryButton, { borderColor: colors.border }]}
                    focusedStyle={[styles.secondaryButtonFocused, { borderColor: colors.focus }]}
                  >
                    <Text style={[styles.secondaryButtonText, { color: colors.text }]}>Add to Watchlist</Text>
                  </FocusablePressable>
                </View>
              </View>
            </ImageBackground>
          </View>

          <View style={[styles.detailPanel, { backgroundColor: colors.card, borderColor: colors.border }]}> 
            <Text style={[styles.detailHighlight, { color: colors.tint }]}>{detailPanel.highlight}</Text>
            <Text style={[styles.detailTitle, { color: colors.text }]}>{detailPanel.title}</Text>
            <Text style={[styles.detailMeta, { color: colors.subtitle }]}>{detailPanel.meta}</Text>
            <Text style={[styles.detailRating, { color: colors.tint }]}>★ {detailPanel.rating}</Text>
            <Text style={[styles.detailDescription, { color: colors.text }]} numberOfLines={3}>
              {detailPanel.description}
            </Text>
          </View>

          <View style={styles.comingSoonBanner}>
            <View style={[styles.comingSoonCard, { backgroundColor: colors.card, borderColor: colors.border }]}> 
              <Text style={[styles.comingSoonTitle, { color: colors.text }]}>
                {featuredContent.comingSoon.title}
              </Text>
              <Text style={[styles.comingSoonSubtitle, { color: colors.subtitle }]}>
                {featuredContent.comingSoon.subtitle}
              </Text>
              <Text style={[styles.comingSoonMeta, { color: colors.tint }]}>
                {featuredContent.comingSoon.releaseWindow}
              </Text>
            </View>
          </View>

          {filteredRails.map((rail, railIndex) => (
            <View key={rail.id} style={styles.railSection}>
              <View style={styles.railHeader}>
                <Text style={[styles.railTitle, { color: colors.text }]}>{rail.title}</Text>
                {rail.subtitle && (
                  <Text style={[styles.railSubtitle, { color: colors.subtitle }]}>{rail.subtitle}</Text>
                )}
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.railList}
              >
                {rail.items.map((item, index) => {
                  const isPoster = rail.layout === 'poster';

                  return (
                    <Link key={item.id} href={`/movie-details?id=${item.id}`} asChild>
                      <FocusablePressable
                        onFocus={() => setSpotlightItem(item)}
                        onBlur={() => {
                          setSpotlightItem((current) => (current?.id === item.id ? null : current));
                        }}
                        style={[
                          styles.cardBase,
                          { backgroundColor: colors.card },
                          isPoster ? styles.posterCard : styles.landscapeCard,
                        ]}
                        focusedStyle={[styles.cardFocused, { borderColor: colors.focus }]}
                        testID={`rail-${rail.id}-item-${item.id}`}
                      >
                        <Image
                          source={{ uri: isPoster ? item.poster : item.thumbnail }}
                          style={[
                            styles.cardImage,
                            isPoster ? styles.posterImage : styles.landscapeImage,
                          ]}
                          resizeMode="cover"
                        />

                        <View style={styles.cardBody}>
                          <View style={styles.cardMetaRow}>
                            <Text style={[styles.cardBadge, { color: colors.tint }]}>★ {item.rating}</Text>
                            <Text style={[styles.cardBadge, { color: colors.text }]}>{item.maturityRating}</Text>
                            {item.isOriginal && (
                              <Text style={[styles.cardBadge, styles.originalBadge]}>Original</Text>
                            )}
                          </View>
                          <Text
                            style={[styles.cardTitle, { color: colors.text }]}
                            numberOfLines={1}
                          >
                            {item.title}
                          </Text>
                          <Text
                            style={[styles.cardLogline, { color: colors.subtitle }]}
                            numberOfLines={2}
                          >
                            {item.logline}
                          </Text>
                          {typeof item.progress === 'number' && (
                            <View style={styles.progressTrack}>
                              <View
                                style={[
                                  styles.progressFill,
                                  { backgroundColor: colors.tint, width: `${Math.round(item.progress * 100)}%` },
                                ]}
                              />
                            </View>
                          )}
                        </View>
                      </FocusablePressable>
                    </Link>
                  );
                })}
              </ScrollView>
            </View>
          ))}

          {Platform.isTV && (
            <View style={styles.remoteHint}>
              <Text style={[styles.remoteHintText, { color: colors.subtitle }]}>
                Use the DPAD to move across rails. Press the MENU button to return to the header.
              </Text>
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 36,
    paddingVertical: 18,
  },
  logo: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  nav: {
    flexDirection: 'row',
    gap: 18,
  },
  navItemContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
  },
  navItemSelected: {
    backgroundColor: 'rgba(229, 9, 20, 0.12)',
  },
  navItemFocused: {
    backgroundColor: 'rgba(229, 9, 20, 0.2)',
  },
  navItem: {
    fontSize: 18,
    fontWeight: '600',
  },
  layout: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebar: {
    width: 260,
    borderRightWidth: 1,
  },
  menu: {
    flex: 1,
  },
  menuContent: {
    paddingVertical: 24,
  },
  menuSection: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
    paddingHorizontal: 24,
  },
  menuItemContainer: {
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  menuItemFocused: {
    borderWidth: 2,
  },
  menuItem: {
    fontSize: 18,
    paddingVertical: 16,
    paddingHorizontal: 18,
  },
  main: {
    flex: 1,
    paddingHorizontal: 32,
  },
  heroSection: {
    height: 360,
    marginBottom: 24,
    borderRadius: 20,
    overflow: 'hidden',
  },
  heroBackground: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  heroBackgroundImage: {
    borderRadius: 20,
  },
  heroOverlay: {
    padding: 32,
  },
  heroTagline: {
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 6,
  },
  heroTitle: {
    fontSize: 40,
    fontWeight: '800',
    marginBottom: 8,
  },
  heroMeta: {
    fontSize: 16,
    marginBottom: 12,
  },
  heroSynopsis: {
    fontSize: 16,
    lineHeight: 24,
    maxWidth: 600,
  },
  heroButtons: {
    flexDirection: 'row',
    gap: 18,
    marginTop: 26,
  },
  primaryButton: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  primaryButtonFocused: {
    transform: [{ scale: 1.06 }],
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  secondaryButton: {
    borderWidth: 1,
    paddingHorizontal: 28,
    paddingVertical: 16,
    borderRadius: 12,
  },
  secondaryButtonFocused: {
    transform: [{ scale: 1.06 }],
  },
  secondaryButtonText: {
    fontSize: 18,
    fontWeight: '600',
  },
  detailPanel: {
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 24,
    gap: 6,
  },
  detailHighlight: {
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  detailTitle: {
    fontSize: 28,
    fontWeight: '700',
  },
  detailMeta: {
    fontSize: 14,
  },
  detailRating: {
    fontSize: 16,
    fontWeight: '700',
  },
  detailDescription: {
    fontSize: 16,
    lineHeight: 24,
  },
  comingSoonBanner: {
    marginBottom: 24,
  },
  comingSoonCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 24,
  },
  comingSoonTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  comingSoonSubtitle: {
    fontSize: 14,
    marginBottom: 10,
  },
  comingSoonMeta: {
    fontSize: 14,
    fontWeight: '700',
  },
  railSection: {
    marginBottom: 32,
  },
  railHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  railTitle: {
    fontSize: 24,
    fontWeight: '700',
  },
  railSubtitle: {
    fontSize: 14,
  },
  railList: {
    gap: 18,
    paddingRight: 32,
  },
  cardBase: {
    width: 320,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
  },
  landscapeCard: {
    height: 260,
  },
  posterCard: {
    width: 220,
    height: 320,
  },
  cardFocused: {
    borderWidth: 2,
    transform: [{ scale: 1.04 }],
  },
  cardImage: {
    width: '100%',
  },
  landscapeImage: {
    height: 180,
  },
  posterImage: {
    height: 240,
  },
  cardBody: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 6,
  },
  cardMetaRow: {
    flexDirection: 'row',
    gap: 8,
  },
  cardBadge: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  originalBadge: {
    color: '#E50914',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  cardLogline: {
    fontSize: 13,
    lineHeight: 18,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.12)',
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
  },
  remoteHint: {
    paddingVertical: 24,
  },
  remoteHintText: {
    fontSize: 14,
    textAlign: 'center',
  },
});