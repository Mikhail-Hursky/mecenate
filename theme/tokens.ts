export const COLORS = {
  black: '#1a1a1a',

  primary50: '#D5C9FF',
  primary100: '#6115CD',
  primary200: '#4E11A4',

  white: '#FFFFFF',
  linear: '#EEEFF1CC',

  gray100: '#EFF2F7',
  gray200: '#D4D4D4',

  black50: '#B6BEC8',
  black100: '#57626F',

  like10: '#FFEAF1',
  like50: '#FFBAD2',
  like100: '#FF2B75',
  like200: '#EA276B',

  transparent: 'transparent',
} as const;

export const typography = {
  medium: {
    fontFamily: 'Manrope_500Medium',
    fontWeight: '500',
  },
  bold: {
    fontFamily: 'Manrope_700Bold',
    fontWeight: '700',
  },
} as const;

export const typographySize = {
  xs: {
    fontSize: 13,
    lineHeight: 18,
  },
  sm: {
    fontSize: 14,
    lineHeight: 20,
  },
  md: {
    fontSize: 15,
    lineHeight: 20,
  },
  xl: {
    fontSize: 18,
    lineHeight: 26,
  },
} as const;

