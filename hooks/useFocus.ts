import { useState, useCallback, useEffect } from 'react';
import { Platform, TVEventHandler } from 'react-native';

export type TVRemoteEvent = {
  eventType: string;
  [key: string]: unknown;
};

export type TVEventHandlerLike = {
  enable: (component: unknown, callback: (component: unknown, event: TVRemoteEvent) => void) => void;
  disable: () => void;
};

export type TVEventHandlerConstructor = new () => TVEventHandlerLike;

export const resolveTVEventHandlerConstructor = (): TVEventHandlerConstructor | undefined => {
  const maybeCtor = TVEventHandler as unknown as TVEventHandlerConstructor | undefined;
  return typeof maybeCtor === 'function' ? maybeCtor : undefined;
};

export const useTVFocus = () => {
  const [isFocused, setIsFocused] = useState(false);
  const [hasFocused, setHasFocused] = useState(false);
  const tvEventHandlerCtor = resolveTVEventHandlerConstructor();
  const tvEventSupported = Platform.isTV && !!tvEventHandlerCtor;

  const onFocus = useCallback(() => {
    setIsFocused(true);
    setHasFocused(true);
  }, []);

  const onBlur = useCallback(() => {
    setIsFocused(false);
  }, []);

  // TV Event Handler for remote control
  useEffect(() => {
    if (!tvEventSupported || !tvEventHandlerCtor) {
      return;
    }

    let tvEventHandler: TVEventHandlerLike | null = null;

    const enableTVEventHandler = () => {
      try {
        tvEventHandler = new tvEventHandlerCtor();
        tvEventHandler.enable(null, (_component: unknown, event: TVRemoteEvent) => {
          if (event.eventType === 'focus') {
            console.log('Focus event:', event.eventType);
          } else if (event.eventType === 'blur') {
            console.log('Blur event:', event.eventType);
          }
        });
      } catch (error) {
        console.warn('Failed to enable TVEventHandler focus tracking:', error);
      }
    };

    const disableTVEventHandler = () => {
      try {
        tvEventHandler?.disable?.();
      } finally {
        tvEventHandler = null;
      }
    };

    enableTVEventHandler();
    return disableTVEventHandler;
  }, [tvEventSupported, tvEventHandlerCtor]);

  return {
    isFocused,
    hasFocused,
    onFocus,
    onBlur,
    focusProps: Platform.isTV ? {
      onFocus,
      onBlur,
      hasTVPreferredFocus: !hasFocused, // Set initial focus
    } : {},
  };
};

export const useTVNavigation = () => {
  const [lastEvent, setLastEvent] = useState<string>('');

  useEffect(() => {
    const handlerCtor = resolveTVEventHandlerConstructor();
    if (!Platform.isTV || !handlerCtor) {
      return;
    }

    let tvEventHandler: TVEventHandlerLike | null = null;

    try {
      tvEventHandler = new handlerCtor();
      tvEventHandler.enable(null, (_component: unknown, event: TVRemoteEvent) => {
        switch (event.eventType) {
          case 'up':
            setLastEvent('UP pressed');
            break;
          case 'down':
            setLastEvent('DOWN pressed');
            break;
          case 'left':
            setLastEvent('LEFT pressed');
            break;
          case 'right':
            setLastEvent('RIGHT pressed');
            break;
          case 'select':
            setLastEvent('SELECT pressed');
            break;
          case 'menu':
            setLastEvent('MENU pressed');
            break;
          case 'playPause':
            setLastEvent('PLAY/PAUSE pressed');
            break;
          default:
            setLastEvent(`Unknown: ${event.eventType}`);
        }
      });
    } catch (error) {
      console.warn('Failed to enable TVEventHandler navigation tracking:', error);
    }

    return () => {
      tvEventHandler?.disable?.();
      tvEventHandler = null;
    };
  }, []);

  return { lastEvent };
};