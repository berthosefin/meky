import { Ionicons } from '@expo/vector-icons';
import { Stack, useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Alert, FlatList, Image, Pressable, Text, TextInput, View } from 'react-native';

import { Card, CardTitle, CodePreview } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { filterCodes } from '@/lib/filterCodes';
import { useIconColor, usePrimaryColor } from '@/lib/theme';
import { useI18n } from '@/i18n/I18nProvider';
import { deleteCode, listCodes, togglePinned } from '@/storage/storage';
import type { UssdCode } from '@/types';

export default function HomeScreen() {
  const router = useRouter();
  const { t, lang, setLang } = useI18n();
  const [codes, setCodes] = useState<UssdCode[]>([]);
  const [query, setQuery] = useState('');
  const iconColor = useIconColor();
  const primaryColor = usePrimaryColor();
  const filtered = useMemo(() => filterCodes(codes, query), [codes, query]);

  useFocusEffect(
    useCallback(() => {
      setCodes(listCodes());
    }, [])
  );

  const confirmDelete = (code: UssdCode) => {
    Alert.alert(t('home.deleteTitle'), t('home.deleteMessage', { name: code.name }), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('home.deleteConfirm'),
        style: 'destructive',
        onPress: () => {
          deleteCode(code.id);
          setCodes(listCodes());
        },
      },
    ]);
  };

  const togglePin = (id: string) => {
    togglePinned(id);
    setCodes(listCodes());
  };

  const openCode = (id: string) => router.push(`/code/${id}`);

  return (
    <>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <Image
              source={require('../assets/icon.png')}
              style={{ width: 28, height: 28, borderRadius: 7, marginRight: 10 }}
            />
          ),
          headerRight: () => (
            <View className="flex-row items-center gap-4">
              <Pressable
                onPress={() => setLang(lang === 'fr' ? 'en' : 'fr')}
                hitSlop={8}
                accessibilityLabel={lang === 'fr' ? 'English' : 'Français'}
              >
                <Text className="text-sm font-semibold text-foreground">{lang === 'fr' ? 'EN' : 'FR'}</Text>
              </Pressable>
              <Pressable
                onPress={() => router.push('/backup')}
                hitSlop={8}
                accessibilityLabel={t('nav.backupA11y')}
              >
                <Ionicons name="archive-outline" size={22} color={iconColor} />
              </Pressable>
              <Pressable
                onPress={() => router.push('/fees')}
                hitSlop={8}
                accessibilityLabel={t('nav.feesA11y')}
              >
                <Ionicons name="calculator-outline" size={22} color={iconColor} />
              </Pressable>
            </View>
          ),
        }}
      />

      {codes.length === 0 ? (
        <View className="flex-1 bg-background">
          <EmptyState
            title={t('home.emptyTitle')}
            description={t('home.emptyDescription')}
            actionLabel={t('home.addAction')}
            onAction={() => router.push('/code/new')}
          />
          <Fab onPress={() => router.push('/code/new')} />
        </View>
      ) : (
        <View className="flex-1 bg-background">
          <View className="px-4 pt-4">
            <View className="h-11 flex-row items-center rounded-md border border-input bg-card px-3">
              <Ionicons name="search" size={18} color={iconColor} />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder={t('home.searchPlaceholder')}
                placeholderTextColor="rgb(var(--muted-foreground))"
                className="flex-1 px-2 text-base text-foreground"
                returnKeyType="search"
                accessibilityLabel={t('home.searchPlaceholder')}
              />
              {query.length > 0 && (
                <Pressable
                  onPress={() => setQuery('')}
                  hitSlop={8}
                  accessibilityLabel={t('home.clearSearch')}
                >
                  <Ionicons name="close-circle" size={18} color={iconColor} />
                </Pressable>
              )}
            </View>
          </View>
          {filtered.length === 0 ? (
            <EmptyState
              title={t('home.noResultTitle')}
              description={t('home.noResultDescription', { query: query.trim() })}
              actionLabel={t('home.clearSearch')}
              onAction={() => setQuery('')}
            />
          ) : (
            <FlatList
              data={filtered}
              keyExtractor={(item) => item.id}
              contentContainerStyle={{ gap: 8, padding: 16, paddingBottom: 96 }}
              renderItem={({ item }) => (
                <Card onPress={() => openCode(item.id)} onLongPress={() => confirmDelete(item)}>
                  <View className="flex-row items-center justify-between">
                    <CardTitle>{item.name}</CardTitle>
                    <View className="flex-row gap-4">
                      <Pressable
                        onPress={() => togglePin(item.id)}
                        hitSlop={8}
                        accessibilityLabel={item.pinned ? t('common.unpin') : t('common.pin')}
                      >
                        <Ionicons
                          name={item.pinned ? 'pin' : 'pin-outline'}
                          size={20}
                          color={item.pinned ? primaryColor : iconColor}
                        />
                      </Pressable>
                      <Pressable onPress={() => router.push(`/code/${item.id}?edit=1`)} hitSlop={8}>
                        <Ionicons name="create-outline" size={20} color={iconColor} />
                      </Pressable>
                      <Pressable onPress={() => confirmDelete(item)} hitSlop={8}>
                        <Ionicons name="trash-outline" size={20} color={iconColor} />
                      </Pressable>
                    </View>
                  </View>
                  <CodePreview>{item.code}</CodePreview>
                </Card>
              )}
            />
          )}
          <Fab onPress={() => router.push('/code/new')} />
        </View>
      )}
    </>
  );
}

function Fab({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      className="absolute bottom-6 right-6 h-14 w-14 items-center justify-center rounded-full bg-primary shadow-lg"
      android_ripple={{ color: 'rgba(255,255,255,0.2)' }}
    >
      <Text className="text-3xl leading-none text-primary-foreground">+</Text>
    </Pressable>
  );
}
