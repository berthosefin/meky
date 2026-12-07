import '../global.css';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';

import { I18nProvider, useI18n } from '@/i18n/I18nProvider';

export default function RootLayout() {
  return (
    <I18nProvider>
      <AppStack />
    </I18nProvider>
  );
}

function AppStack() {
  const { t } = useI18n();
  const scheme = useColorScheme();
  const dark = scheme === 'dark';

  return (
    <>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: dark ? '#09090B' : '#FAFAFA' },
          headerTintColor: dark ? '#FAFAFA' : '#18181B',
          headerTitleStyle: { fontWeight: '600' },
          headerShadowVisible: false,
          headerTitle: t('nav.title'),
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="fees" options={{ title: t('nav.fees') }} />
        <Stack.Screen name="code/new" options={{ title: t('nav.newCode') }} />
        <Stack.Screen name="code/[id]" options={{ title: t('nav.execute') }} />
        <Stack.Screen name="backup" options={{ title: t('nav.backup') }} />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
}
