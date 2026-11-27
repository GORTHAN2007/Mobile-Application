import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation';
import { colors } from '../../theme';
import { Header } from '../../components/Header';

type Props = NativeStackScreenProps<RootStackParamList, 'ImageViewer'>;

export function ImageViewerScreen({ route, navigation }: Props) {
  const { imageUrl, senderName } = route.params;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Header
        title={senderName ?? 'Image'}
        leftIcon="close"
        leftAccessibilityLabel="Close image"
        onLeftPress={() => navigation.goBack()}
      />
      <View style={styles.center}>
        <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="contain" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
