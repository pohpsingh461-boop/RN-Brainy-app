import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme, ThemeType, LanguageType, ColorScheme } from '../context/ThemeContext';
import { useTranslation } from '../hooks/useTranslation';

export default function SettingsScreen() {
  const { theme, setTheme, language, setLanguage, colorScheme, setColorScheme, colors, isDark } = useTheme();
  const { t } = useTranslation();
  const [cloudBackupEnabled, setCloudBackupEnabled] = useState(false);

  const themeOptions: ThemeType[] = ['light', 'dark', 'auto'];
  const languageOptions: LanguageType[] = ['en', 'hi'];
  const colorOptions: ColorScheme[] = ['blue', 'green', 'purple', 'orange', 'red'];

  const handleBackupNow = () => {
    Alert.alert(t('success'), t('cloudBackupEnabled'));
  };

  const SettingSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <View style={[styles.section, { borderBottomColor: colors.border }]}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>{title}</Text>
      {children}
    </View>
  );

  const OptionButton = ({
    label,
    isSelected,
    onPress,
  }: {
    label: string;
    isSelected: boolean;
    onPress: () => void;
  }) => (
    <TouchableOpacity
      style={[
        styles.optionButton,
        {
          backgroundColor: isSelected ? colors.primaryLight : colors.surface,
          borderColor: isSelected ? colors.primary : colors.border,
        },
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.optionText,
          {
            color: isSelected ? colors.primary : colors.text,
            fontWeight: isSelected ? '600' : '400',
          },
        ]}
      >
        {label}
      </Text>
      {isSelected && (
        <MaterialCommunityIcons name="check" size={20} color={colors.primary} />
      )}
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Theme Settings */}
      <SettingSection title={t('theme')}>
        <View style={styles.optionsGrid}>
          {themeOptions.map((option) => (
            <OptionButton
              key={option}
              label={
                option === 'light'
                  ? t('lightMode')
                  : option === 'dark'
                  ? t('darkMode')
                  : t('autoMode')
              }
              isSelected={theme === option}
              onPress={() => setTheme(option)}
            />
          ))}
        </View>
      </SettingSection>

      {/* Language Settings */}
      <SettingSection title={t('language')}>
        <View style={styles.optionsGrid}>
          {languageOptions.map((option) => (
            <OptionButton
              key={option}
              label={option === 'en' ? t('english') : t('hindi')}
              isSelected={language === option}
              onPress={() => setLanguage(option)}
            />
          ))}
        </View>
      </SettingSection>

      {/* Color Scheme Settings */}
      <SettingSection title={t('colorScheme')}>
        <View style={styles.colorGrid}>
          {colorOptions.map((option) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.colorOption,
                {
                  borderColor: colorScheme === option ? colors.primary : colors.border,
                  borderWidth: colorScheme === option ? 3 : 1,
                },
              ]}
              onPress={() => setColorScheme(option)}
            >
              <View
                style={[
                  styles.colorCircle,
                  {
                    backgroundColor:
                      option === 'blue'
                        ? '#3b82f6'
                        : option === 'green'
                        ? '#10b981'
                        : option === 'purple'
                        ? '#a855f7'
                        : option === 'orange'
                        ? '#f59e0b'
                        : '#ef4444',
                  },
                ]}
              />
              <Text style={[styles.colorLabel, { color: colors.text }]}>
                {option === 'blue'
                  ? t('blue')
                  : option === 'green'
                  ? t('green')
                  : option === 'purple'
                  ? t('purple')
                  : option === 'orange'
                  ? t('orange')
                  : t('red')}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </SettingSection>

      {/* Cloud Backup Settings */}
      <SettingSection title={t('cloudBackup')}>
        <View
          style={[
            styles.backupOption,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.backupInfo}>
            <Text style={[styles.backupLabel, { color: colors.text }]}>
              {t('enableCloudBackup')}
            </Text>
            <Text style={[styles.backupStatus, { color: colors.textSecondary }]}>
              {cloudBackupEnabled ? t('cloudBackupEnabled') : t('cloudBackupDisabled')}
            </Text>
          </View>
          <Switch
            value={cloudBackupEnabled}
            onValueChange={setCloudBackupEnabled}
            trackColor={{ false: colors.border, true: colors.primaryLight }}
            thumbColor={cloudBackupEnabled ? colors.primary : colors.textSecondary}
          />
        </View>

        {cloudBackupEnabled && (
          <View style={styles.backupActions}>
            <TouchableOpacity
              style={[styles.backupButton, { backgroundColor: colors.primary }]}
              onPress={handleBackupNow}
            >
              <MaterialCommunityIcons name="cloud-upload" size={20} color="#ffffff" />
              <Text style={styles.backupButtonText}>{t('backupNow')}</Text>
            </TouchableOpacity>
            <View style={[styles.lastBackup, { backgroundColor: colors.surface }]}>
              <Text style={[styles.lastBackupLabel, { color: colors.textSecondary }]}>
                {t('lastBackup')}
              </Text>
              <Text style={[styles.lastBackupTime, { color: colors.text }]}>
                {t('never')}
              </Text>
            </View>
          </View>
        )}
      </SettingSection>

      {/* About Section */}
      <SettingSection title={t('about')}>
        <View style={[styles.aboutItem, { borderBottomColor: colors.border }]}>
          <Text style={[styles.aboutLabel, { color: colors.textSecondary }]}>
            {t('appName')}
          </Text>
          <Text style={[styles.aboutValue, { color: colors.text }]}>RN Brainy</Text>
        </View>
        <View style={[styles.aboutItem, { borderBottomColor: colors.border }]}>
          <Text style={[styles.aboutLabel, { color: colors.textSecondary }]}>
            {t('version')}
          </Text>
          <Text style={[styles.aboutValue, { color: colors.text }]}>1.0.0</Text>
        </View>
        <View style={styles.aboutItem}>
          <Text style={[styles.aboutLabel, { color: colors.textSecondary }]}>
            {t('developer')}
          </Text>
          <Text style={[styles.aboutValue, { color: colors.text }]}>RN Brainy Team</Text>
        </View>
      </SettingSection>

      <View style={styles.spacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  optionsGrid: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap',
  },
  optionButton: {
    flex: 1,
    minWidth: '45%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  optionText: {
    fontSize: 14,
  },
  colorGrid: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap',
  },
  colorOption: {
    flex: 1,
    minWidth: '30%',
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 8,
  },
  colorCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginBottom: 8,
  },
  colorLabel: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  backupOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
  },
  backupInfo: {
    flex: 1,
  },
  backupLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  backupStatus: {
    fontSize: 12,
  },
  backupActions: {
    gap: 12,
  },
  backupButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  backupButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  lastBackup: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  lastBackupLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  lastBackupTime: {
    fontSize: 14,
    fontWeight: '600',
  },
  aboutItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  aboutLabel: {
    fontSize: 14,
  },
  aboutValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  spacer: {
    height: 20,
  },
});
