import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { MessageRow } from '../src/components/MessageRow';
import { Message } from '../src/types/models';

jest.mock('@expo/vector-icons', () => ({ Ionicons: 'Ionicons' }));
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

const sampleMessage: Message = {
  id: 'm-1',
  conversationId: 'ch-general',
  conversationType: 'channel',
  senderId: 'user-1',
  senderName: 'Maya Lin',
  text: 'Dark mode tokens are live!',
  createdAt: Date.now(),
  status: 'sent',
  reactions: [{ emoji: '🔥', userIds: ['user-2'] }],
  threadCount: 2,
};

describe('MessageRow', () => {
  it('renders sender name, message text, reactions, and thread count', async () => {
    const onThreadPress = jest.fn();
    const { getByText } = await render(
      <MessageRow
        message={sampleMessage}
        isGrouped={false}
        currentUserId="user-me"
        onLongPress={jest.fn()}
        onReactionPress={jest.fn()}
        onThreadPress={onThreadPress}
        onImagePress={jest.fn()}
      />,
    );

    expect(getByText('Maya Lin')).toBeTruthy();
    expect(getByText('Dark mode tokens are live!')).toBeTruthy();
    expect(getByText('🔥 1')).toBeTruthy();

    fireEvent.press(getByText('2 replies'));
    expect(onThreadPress).toHaveBeenCalledWith(sampleMessage);
  });
});
