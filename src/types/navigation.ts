import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Welcome: undefined;
  Login: undefined;
  SignUp: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  DMs: undefined;
  Search: undefined;
  You: undefined;
};

export type MainDrawerParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainDrawerParamList>;
  Chat: {
    conversationId: string;
    conversationType: 'channel' | 'dm';
    title: string;
  };
  Thread: {
    parentMessageId: string;
    conversationId: string;
    conversationType: 'channel' | 'dm';
    title: string;
  };
  ChannelDetails: {
    channelId: string;
  };
  CreateChannel: undefined;
  ImageViewer: {
    imageUrl: string;
    senderName?: string;
  };
};
