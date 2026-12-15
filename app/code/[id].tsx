import { Ionicons } from '@expo/vector-icons';
import { Stack, useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';

import { CodeForm } from '@/components/code-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useI18n } from '@/i18n/I18nProvider';
import { keyboardFor } from '@/lib/keyboard';
import { placeholderFor, substitute } from '@/lib/parseCode';
import { useIconColor } from '@/lib/theme';
import { launchUssd } from '@/lib/ussd';
import { deleteCode, getCode } from '@/storage/storage';
import type { UssdCode } from '@/types';

export default function CodeScreen() {
  const { id, edit } = useLocalSearchParams<{ id: string; edit?: string }>();
  const router = useRouter();
  const { t } = useI18n();
  const [code, setCode] = useState<UssdCode | undefined>(() => getCode(id));

  useFocusEffect(
    useCallback(() => {
      setCode(getCode(id));
    }, [id])
  );

  if (!code) {
    return (
      <View className="flex-1 items-center justify-center gap-3 bg-background px-8">
        <Text className="text-base font-semibold text-foreground">{t('nav.notFound')}</Text>
        <Button title={t('nav.back')} onPress={() => router.back()} />
      </View>
    );
  }

  if (edit === '1') {
    return (
      <>
        <Stack.Screen options={{ title: t('nav.editCode') }} />
        <CodeForm initial={code} />
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: t('nav.executeCode') }} />
      <ExecuteView code={code} />
    </>
  );
}

function ExecuteView({ code }: { code: UssdCode }) {
  const router = useRouter();
  const { t } = useI18n();
  const [values, setValues] = useState<Record<string, string>>({});
  const [missing, setMissing] = useState<string[]>([]);
  const iconColor = useIconColor();

  const preview = substitute(code.code, values);

  const handleExecute = async () => {
    const empty = code.variables.filter((variable) => !values[variable.name]?.trim()).map((variable) => variable.name);
    setMissing(empty);
    if (empty.length > 0) return;
    try {
      await launchUssd(preview);
    } catch {
      Alert.alert(t('code.launchErrorTitle'), t('code.launchError'));
    }
  };

  const confirmDelete = () => {
    Alert.alert(t('home.deleteTitle'), t('home.deleteMessage', { name: code.name }), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('home.deleteConfirm'),
        style: 'destructive',
        onPress: () => {
          deleteCode(code.id);
          router.replace('/');
        },
      },
    ]);
  };

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{ gap: 16, padding: 16 }}
      automaticallyAdjustKeyboardInsets
    >
      <View className="flex-row items-center justify-between">
        <Text className="text-xl font-semibold text-foreground">{code.name}</Text>
        <View className="flex-row gap-4">
          <Pressable onPress={() => router.push(`/code/${code.id}?edit=1`)} hitSlop={8}>
            <Ionicons name="create-outline" size={22} color={iconColor} />
          </Pressable>
          <Pressable onPress={confirmDelete} hitSlop={8}>
            <Ionicons name="trash-outline" size={22} color="#ef4444" />
          </Pressable>
        </View>
      </View>

      {code.variables.map((variable) => {
        const isMissing = missing.includes(variable.name);
        return (
          <Input
            key={variable.name}
            label={'{'.concat(variable.name, '}')}
            value={values[variable.name] ?? ''}
            onChangeText={(text) => setValues((prev) => ({ ...prev, [variable.name]: text }))}
            placeholder={placeholderFor(variable)}
            keyboardType={keyboardFor(variable.type)}
            error={isMissing ? t('code.valueRequired') : undefined}
          />
        );
      })}

      {code.variables.length === 0 && (
        <Text className="text-sm text-muted-foreground">{t('code.noVariables')}</Text>
      )}

      <View className="rounded-lg border border-border bg-card p-4">
        <Text className="mb-1.5 text-xs font-medium text-muted-foreground">{t('code.preview')}</Text>
        <Text className="font-mono text-sm text-foreground">{preview}</Text>
      </View>

      <Button title={t('code.run')} onPress={handleExecute} />
    </ScrollView>
  );
}
