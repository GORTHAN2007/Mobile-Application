import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { useChatStore } from '../store/chatStore';
export function useNetworkStatus() {
    const [isOnline, setIsOnline] = useState(true);
    const flushOfflineQueue = useChatStore((s) => s.flushOfflineQueue);
    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener((state) => {
            const connected = Boolean(state.isConnected && state.isInternetReachable !== false);
            setIsOnline(connected);
            if (connected) {
                void flushOfflineQueue();
            }
        });
        return unsubscribe;
    }, [flushOfflineQueue]);
    return isOnline;
}
