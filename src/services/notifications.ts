import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { useChatStore } from '../store/chatStore';

Notifications.setNotificationHandler({
  handleNotification: async (notification) => {
    const data = notification.request.content.data as { conversationId?: string } | undefined;
    const activeId = useChatStore.getState().activeConversationId;
    const isViewingSameChat = Boolean(data?.conversationId && data.conversationId === activeId);

    return {
      shouldShowAlert: !isViewingSameChat,
      shouldPlaySound: !isViewingSameChat,
      shouldSetBadge: !isViewingSameChat,
      shouldShowBanner: !isViewingSameChat,
      shouldShowList: !isViewingSameChat,
    };
  },
});

export async function registerForPushNotificationsAsync(): Promise<string | null> {
  try {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('messages', {
        name: 'Messages',
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
      });
      await Notifications.setNotificationChannelAsync('mentions', {
        name: 'Mentions & DMs',
        importance: Notifications.AndroidImportance.MAX,
      });
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      return null;
    }

    const tokenData = await Notifications.getExpoPushTokenAsync();
    return tokenData.data;
  } catch {
    return null;
  }
}

export function subscribeToNotificationTaps(
  onTap: (data: { conversationId?: string; conversationType?: 'channel' | 'dm'; title?: string }) => void,
): () => void {
  const sub = Notifications.addNotificationResponseReceivedListener((response) => {
    const data = response.notification.request.content.data as {
      conversationId?: string;
      conversationType?: 'channel' | 'dm';
      title?: string;
    };
    if (data?.conversationId) {
      onTap(data);
    }
  });
  return () => sub.remove();
}

export async function sendTestLocalNotification(
  conversationId = 'ch-general',
  title = '#general',
): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('messages', {
      name: 'Messages',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
    });
  }

  const { status: existing } = await Notifications.getPermissionsAsync();
  let finalStatus = existing;
  if (existing !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  if (finalStatus !== 'granted') {
    return false;
  }

  await Notifications.scheduleNotificationAsync({
    content: {
      title: `New message in ${title}`,
      body: 'Maya Lin: Tap to jump straight into this conversation.',
      data: {
        conversationId,
        conversationType: 'channel',
        title,
      },
      ...(Platform.OS === 'android' ? { channelId: 'messages' } : {}),
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 2,
    },
  });
  return true;
}
