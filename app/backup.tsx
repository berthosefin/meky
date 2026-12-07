import Constants from 'expo-constants';
import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import { Stack, useRouter } from 'expo-router';
import * as Sharing from 'expo-sharing';
import { useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { useI18n } from '@/i18n/I18nProvider';
import { BackupError, parseBackup, serializeBackup, type BackupFile } from '@/lib/backup';
import { listCodes, mergeCodes, replaceAllCodes } from '@/storage/storage';

function shortDate(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? iso.slice(0, 10) : date.toISOString().slice(0, 10);
}

export default function BackupScreen() {
  const router = useRouter();
  const { t } = useI18n();
  const [busy, setBusy] = useState(false);

  const appVersion = Constants.expoConfig?.version ?? '1.1.0';

  const exportCodes = () => {
    if (busy) return;
    Alert.alert(t('backup.exportTitle'), t('backup.exportMessage'), [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('common.continue'), onPress: () => void writeAndShare() },
    ]);
  };

  const writeAndShare = async () => {
    setBusy(true);
    const fileName = `meky-backup-${new Date().toISOString().slice(0, 10)}.json`;
    const file = new File(Paths.cache, fileName);
    try {
      file.write(JSON.stringify(serializeBackup(listCodes(), appVersion), null, 2));
      await Sharing.shareAsync(file.uri, {
        mimeType: 'application/json',
        dialogTitle: t('nav.backup'),
      });
    } catch {
      Alert.alert(t('backup.exportErrorTitle'), t('backup.exportError'));
    } finally {
      if (file.exists) file.delete();
      setBusy(false);
    }
  };

  const importCodes = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/json',
        copyToCacheDirectory: true,
      });
      if (result.canceled || result.assets.length === 0) return;

      const raw = await new File(result.assets[0].uri).text();
      const backup: BackupFile = parseBackup(raw);
      Alert.alert(
        t('backup.foundTitle'),
        t('backup.foundMessage', { count: backup.codes.length, date: shortDate(backup.exportedAt) }),
        [
          { text: t('common.cancel'), style: 'cancel' },
          { text: t('common.continue'), onPress: () => chooseStrategy(backup) },
        ]
      );
    } catch (error) {
      let message = t('backup.readError');
      if (error instanceof BackupError) {
        message =
          error.reason === 'unsupported-version' ? t('backup.unsupportedVersion') : t('backup.invalidFile');
      }
      Alert.alert(t('backup.importErrorTitle'), message);
    } finally {
      setBusy(false);
    }
  };

  const chooseStrategy = (backup: BackupFile) => {
    if (listCodes().length === 0) {
      applyImport(backup, 'replace');
      return;
    }
    Alert.alert(t('backup.strategyTitle'), t('backup.strategyMessage'), [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('backup.merge'), onPress: () => applyImport(backup, 'merge') },
      { text: t('backup.replace'), style: 'destructive', onPress: () => applyImport(backup, 'replace') },
    ]);
  };

  const applyImport = (backup: BackupFile, strategy: 'merge' | 'replace') => {
    try {
      if (strategy === 'replace') {
        replaceAllCodes(backup.codes);
        Alert.alert(t('backup.doneTitle'), t('backup.doneReplace', { count: backup.codes.length }), [
          { text: t('common.ok'), onPress: () => router.back() },
        ]);
        return;
      }

      const result = mergeCodes(backup.codes);
      Alert.alert(
        t('backup.doneTitle'),
        t('backup.doneMerge', {
          added: result.added,
          updated: result.updated,
          ignored: result.ignored,
        }),
        [{ text: t('common.ok'), onPress: () => router.back() }]
      );
    } catch {
      Alert.alert(t('backup.importErrorTitle'), t('backup.saveError'));
    }
  };

  return (
    <>
      <Stack.Screen options={{ title: t('nav.backup') }} />
      <ScrollView className="flex-1 bg-background" contentContainerStyle={{ gap: 16, padding: 16 }}>
        <View className="gap-2">
          <Text className="text-xl font-semibold text-foreground">{t('backup.heading')}</Text>
          <Text className="text-sm text-muted-foreground">{t('backup.intro')}</Text>
        </View>

        <Button title={t('backup.export')} onPress={exportCodes} disabled={busy} variant="outline" />
        <Button title={t('backup.import')} onPress={importCodes} disabled={busy} variant="outline" />

        <Text className="text-xs text-muted-foreground">{t('backup.privacy')}</Text>
      </ScrollView>
    </>
  );
}
