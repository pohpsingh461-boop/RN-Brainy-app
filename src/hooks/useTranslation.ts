import { useTheme } from '../context/ThemeContext';
import { getTranslation, strings } from '../localization/strings';

export const useTranslation = () => {
  const { language } = useTheme();

  const t = (key: keyof typeof strings.en): string => {
    return getTranslation(key, language);
  };

  return { t, language };
};
