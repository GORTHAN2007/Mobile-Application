import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useFonts, Montserrat_400Regular, Montserrat_500Medium, Montserrat_600SemiBold, Montserrat_700Bold, } from '@expo-google-fonts/montserrat';
import { Providers } from './src/app/Providers';
import { RootNavigator } from './src/app/navigation/RootNavigator';
import { useThemeStore } from './src/store/themeStore';
export default function App() {
    const mode = useThemeStore((s) => s.mode);
    const hydrateTheme = useThemeStore((s) => s.hydrateTheme);
    const [fontsLoaded] = useFonts({
        Montserrat_400Regular,
        Montserrat_500Medium,
        Montserrat_600SemiBold,
        Montserrat_700Bold,
    });
    useEffect(() => {
        void hydrateTheme();
    }, [hydrateTheme]);
    if (!fontsLoaded) {
        return null;
    }
    return (<Providers>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'}/>
      <RootNavigator />
    </Providers>);
}
