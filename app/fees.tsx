import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { Card, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useI18n } from '@/i18n/I18nProvider';
import {
  formatAr,
  isValidAmount,
  optimalSplit,
  RETRAIT_PLAN,
  transferAmountFor,
  TRANSFERT_PLAN,
} from '@/lib/fees';
import { keyboardFor } from '@/lib/keyboard';

type Mode = 'retrait' | 'transfert';

const MODES: Mode[] = ['retrait', 'transfert'];

export default function FeesScreen() {
  const { t } = useI18n();
  const [mode, setMode] = useState<Mode>('retrait');
  const [raw, setRaw] = useState('');
  const [withRetraitFees, setWithRetraitFees] = useState(false);

  const amountText = raw.replace(/[^0-9]/g, '');
  const amount = amountText === '' ? NaN : Number(amountText);
  const plan = mode === 'retrait' ? RETRAIT_PLAN : TRANSFERT_PLAN;
  const term = mode === 'retrait' ? t('fees.termWithdraw') : t('fees.termTransfer');

  const netError =
    amountText !== '' && !isValidAmount(amount, plan)
      ? t('fees.amountError', { min: formatAr(plan.minAmount), max: formatAr(plan.maxAmount) })
      : undefined;

  const transferAmount = useMemo(() => {
    if (amountText === '' || netError != null) return NaN;
    return transferAmountFor(amount, mode === 'transfert' && withRetraitFees);
  }, [amountText, netError, mode, withRetraitFees, amount]);

  const exceedsError =
    mode === 'transfert' &&
    withRetraitFees &&
    Number.isFinite(transferAmount) &&
    transferAmount > TRANSFERT_PLAN.maxAmount
      ? t('fees.maxError', { max: formatAr(TRANSFERT_PLAN.maxAmount) })
      : undefined;

  const error = netError ?? exceedsError;

  const result = useMemo(() => {
    if (amountText === '' || error != null || !Number.isFinite(transferAmount)) return undefined;
    return optimalSplit(transferAmount, plan);
  }, [amountText, error, transferAmount, plan]);

  const updatedAt = plan.updatedAt.split('-').reverse().join('/');

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ gap: 16, padding: 16 }}>
      <View className="flex-row rounded-lg border border-border bg-card p-1" accessibilityRole="tablist">
        {MODES.map((m) => {
          const selected = mode === m;
          return (
            <Pressable
              key={m}
              onPress={() => setMode(m)}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              className={`flex-1 items-center justify-center rounded-md py-2 ${
                selected ? 'bg-primary' : 'bg-transparent'
              }`}
            >
              <Text className={`text-sm font-medium ${selected ? 'text-primary-foreground' : 'text-foreground'}`}>
                {m === 'retrait' ? t('fees.tabWithdraw') : t('fees.tabTransfer')}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Input
        label={mode === 'retrait' ? t('fees.amountWithdraw') : t('fees.amountTransfer')}
        keyboardType={keyboardFor('amount')}
        value={amountText}
        onChangeText={setRaw}
        placeholder={t('fees.amountPlaceholder')}
        error={error}
      />

      {mode === 'transfert' && (
        <Pressable
          onPress={() => setWithRetraitFees((v) => !v)}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: withRetraitFees }}
          className="flex-row items-start gap-2.5 rounded-lg border border-border bg-card p-4"
        >
          <View
            className={`mt-0.5 h-5 w-5 items-center justify-center rounded border ${
              withRetraitFees ? 'border-primary bg-primary' : 'border-input bg-background'
            }`}
          >
            {withRetraitFees && <Text className="text-xs font-bold leading-4 text-primary-foreground">✓</Text>}
          </View>
          <View className="flex-1 gap-1">
            <Label className="text-foreground">{t('fees.withFeesLabel')}</Label>
            <Text className="text-xs text-muted-foreground">{t('fees.withFeesHint')}</Text>
          </View>
        </Pressable>
      )}

      {amountText === '' ? (
        <Text className="text-sm text-muted-foreground">{t('fees.hint')}</Text>
      ) : (
        result != null && (
          <>
            <Card>
              <CardTitle>{t('fees.single', { term })}</CardTitle>
              <Text className="mt-1 text-sm text-muted-foreground">
                {t('fees.singleLine', {
                  amount: formatAr(transferAmount),
                  fee: formatAr(result.singleFee),
                })}
              </Text>
            </Card>

            <Card>
              <CardTitle>{t('fees.optimalSplit')}</CardTitle>
              {result.pieces.length === 1 && result.savings === 0 ? (
                <Text className="mt-1 text-sm text-muted-foreground">{t('fees.oneOnly', { term })}</Text>
              ) : (
                <>
                  {result.pieces.map((piece, index) => (
                    <View key={index} className="mt-1 flex-row items-center justify-between gap-2">
                      <Text className="text-sm text-foreground">
                        {t('fees.piece', {
                          term: term.charAt(0).toUpperCase() + term.slice(1),
                          index: index + 1,
                          amount: formatAr(piece.amount),
                        })}
                      </Text>
                      <Text className="text-sm text-muted-foreground">
                        {t('fees.pieceFee', { amount: formatAr(piece.fee) })}
                      </Text>
                    </View>
                  ))}
                  <View className="mt-2 flex-row items-center justify-between gap-2 border-t border-border pt-2">
                    <Text className="text-sm text-foreground">{t('fees.totalFees')}</Text>
                    <Text className="text-sm font-medium text-foreground">{formatAr(result.totalFee)}</Text>
                  </View>
                </>
              )}
            </Card>

            {result.savings > 0 && (
              <View className="rounded-lg bg-muted p-4">
                <Text className="text-sm text-muted-foreground">{t('fees.savings')}</Text>
                <Text className="mt-0.5 text-2xl font-bold text-primary">{formatAr(result.savings)}</Text>
              </View>
            )}
          </>
        )
      )}

      <Text className="mt-2 text-xs text-muted-foreground">
        {t('fees.updated', { date: updatedAt })}
      </Text>
    </ScrollView>
  );
}
