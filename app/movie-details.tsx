import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  ImageBackground,
  Image,
  Platform,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, Link } from 'expo-router';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';
import { contentById } from '@/data/mockData';
import { FocusablePressable } from '@/components/FocusablePressable';
import { Video, ResizeMode, type AVPlaybackStatus, type VideoFullscreenUpdateEvent, type VideoFullscreenUpdate, type Video as VideoType } from 'expo-av';
import { useRef, useCallback, useEffect } from 'react';
import { TouchableWithoutFeedback, View as RNView } from 'react-native';
import { useFocusEffect } from 'expo-router';

// Use the Video type from expo-av for better type safety
type VideoRef = VideoType;

export default function MovieDetailsScreen() {
  const colorScheme = useColorScheme() || 'dark';
  const colors = Colors[colorScheme];
  const { id = '' } = useLocalSearchParams<{ id?: string }>();

  const movie = useMemo(() => (id ? contentById[id] : undefined), [id]);
  const [isTrailerVisible, setTrailerVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<VideoRef | null>(null);
  const hideTimeout = useRef<ReturnType<typeof setTimeout>>();
  
  const fallbackTrailerUrl = 'https://sdis03.com/data/videos/FILMS/TITAN/Film-institutionnel-externe-SDIS03-2012--h264.FullHD.1080p50.50Mbps.mp4';
  const inlineVideoUrl = movie?.trailerVideoUrl ?? fallbackTrailerUrl;
  const hasInlineVideoPlayer = Boolean(inlineVideoUrl);
  
  // Auto-hide controls after delay
  const resetHideTimeout = useCallback(() => {
    if (hideTimeout.current) {
      clearTimeout(hideTimeout.current);
    }
    hideTimeout.current = setTimeout(() => {
      setShowControls(false);
    }, 3000);
  }, []);

  // Toggle play/pause
  const togglePlayPause = useCallback(async () => {
    if (!videoRef.current) return;
    
    try {
      if (isPlaying) {
        await videoRef.current.pauseAsync();
      } else {
        await videoRef.current.playAsync();
      }
      setShowControls(true);
      resetHideTimeout();
    } catch (error) {
      console.error('Error toggling play/pause:', error);
    }
  }, [isPlaying, resetHideTimeout]);

  // Handle playback status updates
  const handlePlaybackStatusUpdate = useCallback((status: AVPlaybackStatus) => {
    if ('isLoaded' in status) {
      setIsPlaying(status.isPlaying);
    }
  }, []);

  const handleFullscreenUpdate = useCallback((e: VideoFullscreenUpdateEvent) => {
    if (e.fullscreenUpdate === VideoFullscreenUpdate.PLAYER_DID_DISMISS) {
      setTrailerVisible(false);
    }
  }, []);
  const supportsEmbeddedTrailer =
    !hasInlineVideoPlayer && !Platform.isTV && (Platform.OS === 'ios' || Platform.OS === 'android');
  const WebViewComponent = useMemo<React.ComponentType<any> | null>(() => {
    if (!supportsEmbeddedTrailer) {
      return null;
    }
    try {
      const { WebView } = require('react-native-webview') as { WebView: React.ComponentType<any> };
      return WebView;
    } catch (error) {
      console.warn('WebView module unavailable:', error);
      return null;
    }
  }, [supportsEmbeddedTrailer]);

  const canStreamInline = hasInlineVideoPlayer || Boolean(WebViewComponent);

  const handlePlayPress = () => {
    if (hasInlineVideoPlayer || WebViewComponent) {
      setTrailerVisible(true);
    } else if (movie?.trailerWatchUrl) {
      Linking.openURL(movie.trailerWatchUrl);
    }
  };

  const primaryActionLabel = canStreamInline ? 'Play Trailer' : 'Open Trailer Link';

  if (!movie) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}> 
        <View style={styles.emptyState}>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>Movie not found</Text>
          <Link href="/(tabs)" asChild>
            <Pressable style={[styles.backButton, { borderColor: colors.border }]}> 
              <Text style={[styles.backButtonText, { color: colors.text }]}>Back to Home</Text>
            </Pressable>
          </Link>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}> 
      <ScrollView style={styles.content}>
        <ImageBackground
          source={{ uri: movie.backdrop ?? movie.poster }}
          style={styles.heroImage}
          imageStyle={styles.heroImageInner}
        >
          <View style={[styles.heroOverlay, { backgroundColor: 'rgba(0,0,0,0.55)' }]}> 
            <Text style={[styles.heroTitle, { color: colors.text }]}>{movie.title}</Text>
            <Text style={[styles.heroMeta, { color: colors.subtitle }]}>
              {movie.maturityRating} • {movie.runtime} • {movie.year} • ★ {movie.rating}
            </Text>
            <Text style={[styles.heroLogline, { color: colors.text }]} numberOfLines={2}>
              {movie.logline}
            </Text>
          </View>
        </ImageBackground>

        <View style={styles.playerSection}>
          <Text style={[styles.sectionLabel, { color: colors.subtitle }]}>Official Trailer</Text>
          {isTrailerVisible ? (
            hasInlineVideoPlayer ? (
              <View style={styles.videoContainer}>
                <View style={styles.videoWrapper}>
                  <View style={styles.videoWrapper}>
                    <Video
                      ref={videoRef}
                      source={{ 
                        uri: inlineVideoUrl,
                        overrideFileExtensionAndroid: 'mp4',
                        headers: {
                          'User-Agent': 'Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36',
                        },
                      }}
                      style={styles.video}
                      useNativeControls={false}
                      resizeMode={ResizeMode.CONTAIN}
                      isLooping
                      shouldPlay={isTrailerVisible}
                      onPlaybackStatusUpdate={handlePlaybackStatusUpdate}
                      onFullscreenUpdate={handleFullscreenUpdate}
                      onError={(error) => {
                        console.error('Video playback error:', error);
                        setHasError(true);
                      }}
                      onLoadStart={() => setHasError(false)}
                      onLoad={() => {
                        console.log('Video loaded successfully');
                        if (isTrailerVisible && videoRef.current) {
                          videoRef.current.playAsync().catch(error => {
                            console.error('Error starting playback:', error);
                            setHasError(true);
                          });
                        }
                      }}
                      progressUpdateIntervalMillis={1000}
                      onReadyForDisplay={() => {
                        console.log('Video ready for display');
                      }}
                    />
                  </View>
                  <FocusablePressable
                    style={[styles.videoOverlay, !showControls && styles.hidden]}
                    onPress={togglePlayPause}
                    hasTVPreferredFocus={isTrailerVisible}
                    nextFocusUp={-1}
                    nextFocusDown={-1}
                    onFocus={() => {
                      setShowControls(true);
                      resetHideTimeout();
                    }}
                  >
                    {hasError ? (
                      <View style={styles.errorContainer}>
                        <Text style={styles.errorText}>Failed to load video. Please try again.</Text>
                        <FocusablePressable
                          style={[styles.retryButton, { borderColor: colors.tint }]}
                          onPress={() => {
                            setHasError(false);
                            videoRef.current?.playAsync().catch(console.error);
                          }}
                        >
                          <Text style={[styles.retryButtonText, { color: colors.tint }]}>
                            Retry
                          </Text>
                        </FocusablePressable>
                      </View>
                    ) : showControls ? (
                      <View style={styles.controlsContainer}>
                        <FocusablePressable
                          style={styles.controlButton}
                          onPress={togglePlayPause}
                          hasTVPreferredFocus={true}
                        >
                          <Text style={styles.controlButtonText}>
                            {isPlaying ? '❚❚' : '▶'}
                          </Text>
                        </FocusablePressable>
                      </View>
                    ) : null}
                  </FocusablePressable>
                </View>
              </View>
            ) :
            WebViewComponent ? (
              <View style={styles.webViewContainer}>
                <WebViewComponent
                  originWhitelist={['*']}
                  allowsInlineMediaPlayback
                  mediaPlaybackRequiresUserAction={false}
                  javaScriptEnabled
                  style={styles.webView}
                  source={{
                    html: `<!DOCTYPE html><html><head><meta name="viewport" content="initial-scale=1, maximum-scale=1" /></head><body style="margin:0;background-color:black;display:flex;align-items:center;justify-content:center;">
                      <iframe src="${movie.trailerEmbedUrl}" title="${movie.title} trailer" style="width:100%;height:100%;border:0;" allow="autoplay; fullscreen" allowfullscreen></iframe>
                    </body></html>`
                  }}
                />
              </View>
            ) : null
          ) : (
            <ImageBackground
              source={{ uri: movie.poster }}
              style={styles.trailerFallback}
              imageStyle={styles.trailerFallbackImage}
            >
              <View style={styles.trailerFallbackOverlay}>
                <Text style={[styles.trailerFallbackText, { color: colors.text }]}> 
                  {canStreamInline
                    ? 'Ready to watch the trailer? Press Play Trailer to start streaming right here.'
                    : 'Trailer playback requires a mobile device or web browser capable of streaming video.'}
                </Text>
                <FocusablePressable
                  style={[styles.playOverlayButton, { borderColor: canStreamInline ? colors.tint : colors.border }]}
                  focusedStyle={styles.playOverlayButtonFocused}
                  onPress={handlePlayPress}
                  hasTVPreferredFocus
                >
                  <Text style={[styles.playOverlayButtonText, { color: canStreamInline ? colors.tint : colors.text }]}>
                    {primaryActionLabel}
                  </Text>
                </FocusablePressable>
              </View>
            </ImageBackground>
          )}
        </View>

        <View style={styles.details}>
          <Text style={[styles.sectionLabel, { color: colors.subtitle }]}>Synopsis</Text>
          <Text style={[styles.description, { color: colors.text }]}>{movie.synopsis}</Text>

          <View style={styles.posterRow}>
            <Image source={{ uri: movie.poster }} style={styles.posterImage} resizeMode="cover" />
            <View style={styles.posterMeta}>
              <Text style={[styles.metaLabel, { color: colors.subtitle }]}>Runtime</Text>
              <Text style={[styles.metaValue, { color: colors.text }]}>{movie.runtime}</Text>
              <Text style={[styles.metaLabel, { color: colors.subtitle, marginTop: 12 }]}>Released</Text>
              <Text style={[styles.metaValue, { color: colors.text }]}>{movie.year}</Text>
            </View>
          </View>

          <View style={styles.metaRow}>
            <View style={styles.metaBlock}>
              <Text style={[styles.metaLabel, { color: colors.subtitle }]}>Genres</Text>
              <Text style={[styles.metaValue, { color: colors.text }]}> 
                {movie.genres.join(' • ')}
              </Text>
            </View>
            <View style={styles.metaBlock}>
              <Text style={[styles.metaLabel, { color: colors.subtitle }]}>Rating</Text>
              <Text style={[styles.metaValue, { color: colors.tint }]}>★ {movie.rating}</Text>
            </View>
          </View>

          <View style={styles.actions}>
            <FocusablePressable
              style={[styles.playButton, { backgroundColor: colors.tint }]}
              focusedStyle={styles.playButtonFocused}
              onPress={handlePlayPress}
              hasTVPreferredFocus
            > 
              <Text style={styles.playButtonText}>{primaryActionLabel}</Text>
            </FocusablePressable>
            <FocusablePressable
              style={[styles.secondaryButton, { borderColor: colors.border }]}
              focusedStyle={styles.secondaryButtonFocused}
            > 
              <Text style={[styles.secondaryButtonText, { color: colors.text }]}>Add to Watchlist</Text>
            </FocusablePressable>
          </View>

          <Link href="/(tabs)" asChild>
            <FocusablePressable
              style={[styles.backButton, { borderColor: colors.border }]}
              focusedStyle={styles.secondaryButtonFocused}
            > 
              <Text style={[styles.backButtonText, { color: colors.text }]}>Back to Home</Text>
            </FocusablePressable>
          </Link>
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
  },
  heroImage: {
    width: '100%',
    height: 320,
    justifyContent: 'flex-end',
  },
  heroImageInner: {
    resizeMode: 'cover',
  },
  heroOverlay: {
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 6,
  },
  heroMeta: {
    fontSize: 14,
    marginBottom: 12,
  },
  heroLogline: {
    fontSize: 16,
    lineHeight: 22,
  },
  details: {
    padding: 20,
  },
  playerSection: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    gap: 12,
  },
  sectionLabel: {
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '700',
  },
  trailerFallback: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: 220,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  trailerFallbackImage: {
    resizeMode: 'cover',
    borderRadius: 12,
  },
  trailerFallbackOverlay: {
    backgroundColor: 'rgba(0,0,0,0.55)',
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  trailerFallbackText: {
    fontSize: 14,
    textAlign: 'center',
  },
  playOverlayButton: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
  },
  playOverlayButtonText: {
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  playOverlayButtonFocused: {
    backgroundColor: 'rgba(229, 9, 20, 0.15)',
    borderColor: '#E50914',
  },
  webViewContainer: {
    width: '100%',
  },
  videoContainer: {
    width: '100%',
    height: 300, // Fixed height for better control
    backgroundColor: '#000',
    overflow: 'hidden',
    borderRadius: 8,
    marginBottom: 16,
  },
  videoWrapper: {
    width: '100%',
    height: '100%',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  video: {
    width: '100%',
    height: '100%',
    backgroundColor: '#000',
  },
  errorContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    width: '100%',
    height: '100%',
  },
  errorText: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: '500',
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'white',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  retryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  videoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlsContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  controlButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    marginHorizontal: 10,
  },
  controlButtonText: {
    fontSize: 20,
    color: '#fff',
    textAlign: 'center',
    lineHeight: 24,
  },
  actions: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 30,
  },
  posterContainer: {
    flexDirection: 'row',
    gap: 24,
    marginBottom: 24,
  },
  metaContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    gap: 24,
    marginBottom: 24,
    flexWrap: 'wrap',
  },
  metaBlock: {
    minWidth: 140,
  },
  metaLabel: {
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  moviePoster: {
    width: 150,
    aspectRatio: 2/3,
    borderRadius: 8,
    overflow: 'hidden',
  },
  descriptionText: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
  },
  playButton: {
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 6,
  },
  playButtonFocused: {
    transform: [{ scale: 1.05 }],
  },
  playButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 6,
  },
  secondaryButtonFocused: {
    borderColor: '#E50914',
  },
  secondaryButtonText: {
    fontSize: 16,
  },
  backButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  backButtonText: {
    fontSize: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
  },
  hidden: {
    opacity: 0,
  },
  webView: {
    width: '100%',
    aspectRatio: 16/9,
  },
});