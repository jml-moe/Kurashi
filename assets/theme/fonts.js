import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_600SemiBold,
  DMSans_700Bold,
} from '@expo-google-fonts/dm-sans';
import {
  PlayfairDisplay_400Regular,
  PlayfairDisplay_600SemiBold,
  PlayfairDisplay_700Bold,
} from '@expo-google-fonts/playfair-display';

// Mapping nama alias font untuk digunakan di seluruh komponen via fontFamily
const fontType = {
  'DM-Regular': DMSans_400Regular,
  'DM-Medium': DMSans_500Medium,
  'DM-SemiBold': DMSans_600SemiBold,
  'DM-Bold': DMSans_700Bold,
  'Playfair-Regular': PlayfairDisplay_400Regular,
  'Playfair-SemiBold': PlayfairDisplay_600SemiBold,
  'Playfair-Bold': PlayfairDisplay_700Bold,
};

export default fontType;
