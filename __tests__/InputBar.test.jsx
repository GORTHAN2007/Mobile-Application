import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { InputBar } from '../src/components/InputBar';
jest.mock('@expo/vector-icons', () => ({ Ionicons: 'Ionicons' }));
jest.mock('@react-native-async-storage/async-storage', () => require('@react-native-async-storage/async-storage/jest/async-storage-mock'));
describe('InputBar', () => {
    it('calls onSend with trimmed text and clears input', async () => {
        const onSend = jest.fn();
        const { getByLabelText } = await render(<InputBar onSend={onSend}/>);
        const input = getByLabelText('Message input');
        await fireEvent.changeText(input, '  Hello team!  ');
        await fireEvent.press(getByLabelText('Send message'));
        expect(onSend).toHaveBeenCalledWith('Hello team!');
        expect(input.props.value).toBe('');
    });
    it('does not call onSend when input is empty', async () => {
        const onSend = jest.fn();
        const { getByLabelText } = await render(<InputBar onSend={onSend}/>);
        fireEvent.press(getByLabelText('Send message'));
        expect(onSend).not.toHaveBeenCalled();
    });
});
