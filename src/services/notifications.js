import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { useChatStore } from '../store/chatStore';
Notifications.setNotificationHandler({
    handleNotification: async (notification) => {
        const data = notification.request.content.data;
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
export async function registerForPushNotificationsAsync() {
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
    }
    catch {
        return null;
    }
}
export function subscribeToNotificationTaps(onTap) {
    const sub = Notifications.addNotificationResponseReceivedListener((response) => {
        const data = response.notification.request.content.data;
        if (data?.conversationId) {
            onTap(data);
        }
    });
    return () => sub.remove();
}
