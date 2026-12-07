import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Modal, Pressable, Text, View } from 'react-native';

import { useI18n } from '@/i18n/I18nProvider';
import { useIconColor } from '@/lib/theme';

interface HomeActionsMenuProps {
  visible: boolean;
  onClose: () => void;
}

export function HomeActionsMenu({ visible, onClose }: HomeActionsMenuProps) {
  const router = useRouter();
  const { t, lang, setLang } = useI18n();
  const iconColor = useIconColor();

  const goTo = (path: '/fees' | '/backup') => {
    onClose();
    router.push(path);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      presentationStyle="overFullScreen"
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-end">
        <Pressable
          className="absolute inset-0 bg-black/50"
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel={t('common.close')}
        />

        <View className="gap-1 rounded-t-2xl bg-card px-5 pb-8 pt-4" accessibilityViewIsModal>
          <View className="mb-2 flex-row items-center justify-between">
            <Text className="text-base font-semibold text-foreground">{t('home.menuTitle')}</Text>
            <Pressable
              onPress={onClose}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={t('common.close')}
            >
              <Ionicons name="close" size={22} color={iconColor} />
            </Pressable>
          </View>

          <ActionRow icon="calculator-outline" label={t('nav.fees')} onPress={() => goTo('/fees')} />
          <ActionRow icon="archive-outline" label={t('nav.backup')} onPress={() => goTo('/backup')} />

          <View className="mt-1 flex-row items-center justify-between gap-3 rounded-lg border border-border px-4 py-3">
            <View className="flex-row items-center gap-3">
              <Ionicons name="language-outline" size={20} color={iconColor} />
              <Text className="text-base text-foreground">{t('home.menuLanguage')}</Text>
            </View>
            <View className="flex-row rounded-md border border-input p-0.5">
              {(['fr', 'en'] as const).map((code) => {
                const active = lang === code;
                return (
                  <Pressable
                    key={code}
                    onPress={() => setLang(code)}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: active }}
                    accessibilityLabel={code === 'fr' ? 'Français' : 'English'}
                    className={`rounded px-2.5 py-1 ${active ? 'bg-primary' : ''}`}
                  >
                    <Text
                      className={`text-xs font-semibold ${
                        active ? 'text-primary-foreground' : 'text-muted-foreground'
                      }`}
                    >
                      {code === 'fr' ? 'FR' : 'EN'}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function ActionRow({
  icon,
  label,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
}) {
  const iconColor = useIconColor();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      className="flex-row items-center gap-3 rounded-lg px-1 py-3"
    >
      <Ionicons name={icon} size={20} color={iconColor} />
      <Text className="text-base text-foreground">{label}</Text>
    </Pressable>
  );
}
