import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useI18n } from '@/i18n/I18nProvider';
import { extractVariables } from '@/lib/parseCode';
import { generateId, saveCode } from '@/storage/storage';
import type { UssdCode } from '@/types';

interface CodeFormProps {
  initial?: UssdCode;
}

export function CodeForm({ initial }: CodeFormProps) {
  const router = useRouter();
  const { t } = useI18n();
  const [name, setName] = useState(initial?.name ?? '');
  const [code, setCode] = useState(initial?.code ?? '');
  const [nameError, setNameError] = useState<string | undefined>();
  const [codeError, setCodeError] = useState<string | undefined>();

  const variables = extractVariables(code);

  const handleSave = () => {
    const nextName = name.trim();
    const nextCode = code.trim();
    setNameError(nextName ? undefined : t('form.nameRequired'));
    setCodeError(nextCode ? undefined : t('form.codeRequired'));
    if (!nextName || !nextCode) return;

    const now = Date.now();
    const record: UssdCode = {
      id: initial?.id ?? generateId(),
      name: nextName,
      code: nextCode,
      variables,
      createdAt: initial?.createdAt ?? now,
      updatedAt: now,
    };
    saveCode(record);
    router.back();
  };

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="gap-4 p-4 pb-12"
      automaticallyAdjustKeyboardInsets
    >
      <Input
        label={t('form.name')}
        value={name}
        onChangeText={setName}
        placeholder={t('form.namePlaceholder')}
        error={nameError}
      />
      <Input
        label={t('form.code')}
        value={code}
        onChangeText={setCode}
        placeholder={t('form.codePlaceholder')}
        error={codeError}
        hint={t('form.codeHint')}
        autoCapitalize="characters"
        autoCorrect={false}
        multiline
      />
      {variables.length > 0 && (
        <View className="rounded-lg border border-border bg-card p-4">
          <Text className="mb-2 text-sm font-semibold text-foreground">{t('form.detected')}</Text>
          {variables.map((variable) => (
            <View key={variable.name} className="flex-row items-center justify-between py-1">
              <Text className="font-mono text-sm text-foreground">
                {'{'}
                {variable.name}
                {'}'}
              </Text>
              <Text className="text-xs capitalize text-muted-foreground">{variable.type}</Text>
            </View>
          ))}
        </View>
      )}
      <Button title={initial ? t('form.update') : t('form.save')} onPress={handleSave} />
    </ScrollView>
  );
}
