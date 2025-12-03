import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import {
  resolveTVEventHandlerConstructor,
  TVEventHandlerLike,
} from '@/hooks/useFocus';

export const TVRemoteHandler: React.FC = () => {
  useEffect(() => {
    if (!Platform.isTV) {
      return;
    }

    const HandlerCtor = resolveTVEventHandlerConstructor();
    if (!HandlerCtor) {
      return;
    }

    const tvEventHandler: TVEventHandlerLike | null = new HandlerCtor();
    tvEventHandler?.enable?.(null, () => {});

    return () => {
      tvEventHandler?.disable?.();
    };
  }, []);

  return null;
};