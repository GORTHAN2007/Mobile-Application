export const linking = {
    prefixes: ['chatapp://', 'https://chatapp.example.com'],
    config: {
        screens: {
            Auth: {
                screens: {
                    Welcome: 'welcome',
                    Login: 'login',
                    SignUp: 'signup',
                },
            },
            Main: {
                screens: {
                    MainTabs: {
                        screens: {
                            Home: 'home',
                            DMs: 'dms',
                            Search: 'search',
                            You: 'you',
                        },
                    },
                },
            },
            Chat: 'channel/:conversationId',
            Thread: 'thread/:parentMessageId',
            ChannelDetails: 'channel/:channelId/details',
            CreateChannel: 'create-channel',
            ImageViewer: 'image',
        },
    },
};
