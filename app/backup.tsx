import { Stack, useRouter } from 'expo-router';
import Constants from 'expo-constants';
import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { BackupError, parseBackup, serializeBackup, type BackupFile } from '@/lib/backup';
import { listCodes, mergeCodes, replaceAllCodes } from '@/storage/storage';

function shortDate(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? iso.slice(0, 10) : date.toISOString().slice(0, 10);
}

export default function BackupScreen() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const appVersion = Constants.expoConfig?.version ?? '1.1.0';

  const exportCodes = async () => {
    if (busy) return;
    Alert.alert(
      'Exporter la sauvegarde',
      'Le fichier contient vos données personnelles en clair (numéros, montants). Ne le partagez qu’avec des personnes de confiance.',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Continuer', onPress: () => void writeAndShare() },
      ]
    );
  };

  const writeAndShare = async () => {
    setBusy(true);
    const fileName = `meky-backup-${new Date().toISOString().slice(0, 10)}.json`;
    const file = new File(Paths.cache, fileName);
    try {
      file.write(JSON.stringify(serializeBackup(listCodes(), appVersion), null, 2));
      await Sharing.shareAsync(file.uri, {
        mimeType: 'application/json',
        dialogTitle: 'Sauvegarde Meky',
      });
    } catch {
      Alert.alert('Export impossible', 'Le fichier n’a pas pu être partagé.');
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
        'Sauvegarde trouvée',
        `${backup.codes.length} codes, exportés le ${shortDate(backup.exportedAt)}.`,
        [
          { text: 'Annuler', style: 'cancel' },
          { text: 'Continuer', onPress: () => chooseStrategy(backup) },
        ]
      );
    } catch (error) {
      const message =
        error instanceof BackupError
          ? error.message
          : 'Le fichier sélectionné n’a pas pu être lu.';
      Alert.alert('Import impossible', message);
    } finally {
      setBusy(false);
    }
  };

  const chooseStrategy = (backup: BackupFile) => {
    if (listCodes().length === 0) {
      applyImport(backup, 'replace');
      return;
    }
    Alert.alert('Importer les codes', 'Que voulez-vous faire avec votre carnet actuel ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Fusionner', onPress: () => applyImport(backup, 'merge') },
      { text: 'Remplacer', style: 'destructive', onPress: () => applyImport(backup, 'replace') },
    ]);
  };

  const applyImport = (backup: BackupFile, strategy: 'merge' | 'replace') => {
    try {
      if (strategy === 'replace') {
        replaceAllCodes(backup.codes);
        Alert.alert('Import terminé', `${backup.codes.length} codes restaurés.`, [
          { text: 'OK', onPress: () => router.back() },
        ]);
        return;
      }

      const result = mergeCodes(backup.codes);
      Alert.alert(
        'Import terminé',
        `Ajoutés : ${result.added}\nMis à jour : ${result.updated}\nIgnorés : ${result.ignored}`,
        [{ text: 'OK', onPress: () => router.back() }]
      );
    } catch {
      Alert.alert('Import impossible', 'Les codes n’ont pas pu être enregistrés.');
    }
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Sauvegarde' }} />
      <ScrollView className="flex-1 bg-background" contentContainerStyle={{ gap: 16, padding: 16 }}>
        <View className="gap-2">
          <Text className="text-xl font-semibold text-foreground">Sauvegarde du carnet</Text>
          <Text className="text-sm text-muted-foreground">
            Exportez vos codes dans un fichier, ou restaurez une sauvegarde précédente. Tout se passe sur votre appareil, sans compte ni connexion.
          </Text>
        </View>

        <Button title="Exporter tous les codes" onPress={exportCodes} disabled={busy} variant="outline" />
        <Button title="Importer une sauvegarde" onPress={importCodes} disabled={busy} variant="outline" />

        <Text className="text-xs text-muted-foreground">
          Attention : le fichier exporté contient vos numéros et montants en clair. Conservez-le dans un endroit sûr.
        </Text>
      </ScrollView>
    </>
  );
}
