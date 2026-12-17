import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCurexa } from '~/providers/CurexaProvider';
import { useAppTheme } from '~/theme/AppTheme';
import { useCurexaDrawer } from './CurexaDrawer';

export default function CurexaHeader({
  title,
  subtitle,
  rightAction,
  showBack = false,
}) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { palette } = useAppTheme();
  const { portalMode } = useCurexa();

  const isHospital = portalMode === 'HOSPITAL';

  const defaultTitle = title || (isHospital ? 'Curexa HMS' : 'Curexa Patient Portal');
  const defaultSubtitle =
    subtitle || (isHospital ? 'Hospital Command Center' : 'Patient Care & Medical Records');

  let openDrawer = () => {};
  try {
    const drawerCtx = useCurexaDrawer();
    if (drawerCtx?.openDrawer) {
      openDrawer = drawerCtx.openDrawer;
    }
  } catch {}

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  };

  const renderRightAction = () => {
    if (React.isValidElement(rightAction)) {
      return rightAction;
    }

    if (rightAction && typeof rightAction === 'object' && typeof rightAction.onPress === 'function') {
      return (
        <Pressable
          onPress={rightAction.onPress}
          className="flex-row items-center gap-1 rounded-[12px] bg-emerald-500/15 px-2.5 py-1.5"
        >
          {rightAction.icon && (
            <Ionicons
              name={rightAction.icon}
              size={15}
              color={rightAction.color || '#059669'}
            />
          )}
          {rightAction.label && (
            <Text className="text-[11px] font-bold text-emerald-600">
              {rightAction.label}
            </Text>
          )}
        </Pressable>
      );
    }

    return (
      <View className="flex-row items-center gap-1.5">
        {/* Hub Button */}
        <Pressable
          onPress={openDrawer}
          className="flex-row items-center gap-1 rounded-[12px] bg-emerald-500/15 px-2.5 py-1.5"
        >
          <Ionicons name="grid-outline" size={15} color="#059669" />
          <Text className="text-[11px] font-bold text-emerald-600">Hub</Text>
        </Pressable>
      </View>
    );
  };

  return (
    <>
      <View
        className={`border-b ${palette.surface} ${palette.border}`}
        style={{ paddingTop: Math.max(insets.top, 10), paddingBottom: 8, paddingHorizontal: 12 }}
      >
        <View className="flex-row items-center justify-between">
          {/* Left: Drawer Toggle or Back */}
          <View className="flex-row items-center gap-2.5 flex-1 mr-2">
            <Pressable
              onPress={showBack ? handleBack : openDrawer}
              className={`h-9 w-9 items-center justify-center rounded-[14px] ${palette.surfaceAlt}`}
            >
              <Ionicons
                name={showBack ? 'arrow-back-outline' : 'menu-outline'}
                size={20}
                color={palette.textColor}
              />
            </Pressable>

            <View className="flex-1">
              <View className="flex-row items-center gap-1.5">
                <Text className={`text-[14.5px] font-bold ${palette.text}`} numberOfLines={1}>
                  {defaultTitle}
                </Text>
                <View
                  className={`rounded-full px-1.5 py-0.5 ${
                    isHospital ? 'bg-emerald-500/20' : 'bg-sky-500/20'
                  }`}
                >
                  <Text
                    className={`text-[8.5px] font-bold ${
                      isHospital ? 'text-emerald-600' : 'text-sky-600'
                    }`}
                  >
                    {isHospital ? 'HMS' : 'PATIENT'}
                  </Text>
                </View>
              </View>
              <Text className={`text-[10.5px] ${palette.textMuted}`} numberOfLines={1}>
                {defaultSubtitle}
              </Text>
            </View>
          </View>

          {/* Right Action */}
          {renderRightAction()}
        </View>
      </View>

    </>
  );
}
