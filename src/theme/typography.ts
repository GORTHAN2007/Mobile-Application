import { TextStyle } from 'react-native';

export const typography = {
  h1: {
    fontFamily: 'Montserrat_700Bold',
    fontSize: 26,
    fontWeight: '700',
    lineHeight: 32,
    letterSpacing: -0.4,
  } satisfies TextStyle,
  h2: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 26,
    letterSpacing: -0.2,
  } satisfies TextStyle,
  h3: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 22,
  } satisfies TextStyle,
  body: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 21,
  } satisfies TextStyle,
  bodyBold: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 21,
  } satisfies TextStyle,
  caption: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 18,
  } satisfies TextStyle,
  captionBold: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  } satisfies TextStyle,
  small: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 11,
    fontWeight: '500',
    lineHeight: 14,
  } satisfies TextStyle,
} as const;
