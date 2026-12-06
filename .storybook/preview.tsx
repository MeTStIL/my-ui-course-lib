import { useEffect } from 'react';
import type { Decorator, Preview } from '@storybook/react-vite';
import type { ReactElement, ReactNode } from 'react';
import type { TLocale } from '../src';
import type { TThemeMode } from '../src';
import { arEG, enUS, LocaleContext, ruRU } from '../src';
import { ThemeProvider } from '../src';

const LOCALES: Record<string, TLocale> = {
  'ru-RU': ruRU,
  'en-US': enUS,
  'ar-EG': arEG,
};

const FONT_FAMILY = "system-ui, 'Segoe UI', Roboto, sans-serif";

type TStorybookProvidersProps = {
  theme: TThemeMode;
  locale: TLocale;
  isDocsMode: boolean;
  children: ReactNode;
};

const StorybookProviders = ({ theme, locale, isDocsMode, children }: TStorybookProvidersProps): ReactElement => {
  const isDark = theme === 'dark';

  useEffect(() => {
    if (isDocsMode) {
      document.body.style.removeProperty('background-color');
      document.body.style.removeProperty('color');
      return;
    }

    document.body.style.backgroundColor = isDark ? '#16171d' : '#ffffff';
    document.body.style.color = isDark ? '#f3f4f6' : '#08060d';
    document.body.style.fontFamily = FONT_FAMILY;

    return () => {
      document.body.style.removeProperty('background-color');
      document.body.style.removeProperty('color');
      document.body.style.removeProperty('font-family');
    };
  }, [isDark, isDocsMode]);

  return (
    <ThemeProvider
      theme={theme}
      dir={locale.dir}
      style={{
        fontFamily: FONT_FAMILY,
        color: isDark ? '#f3f4f6' : '#08060d',
        backgroundColor: isDocsMode && isDark ? '#16171d' : 'transparent',
        padding: isDocsMode && isDark ? '24px' : undefined,
        borderRadius: isDocsMode && isDark ? '8px' : undefined,
      }}
    >
      <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
    </ThemeProvider>
  );
};

const withProviders: Decorator = (Story, context) => {
  const theme = (context.globals.theme as TThemeMode | undefined) ?? 'light';
  const localeKey = (context.globals.locale as string | undefined) ?? 'ru-RU';
  const activeLocale = LOCALES[localeKey] ?? ruRU;
  const isDocsMode = context.viewMode === 'docs';

  return (
    <StorybookProviders theme={theme} locale={activeLocale} isDocsMode={isDocsMode}>
      <Story />
    </StorybookProviders>
  );
};

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Цветовая тема компонентов',
      toolbar: {
        title: 'Theme',
        icon: 'sun',
        items: [
          { value: 'light', icon: 'sun', title: 'Light' },
          { value: 'dark', icon: 'moon', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
    locale: {
      description: 'Язык и направление текста (LTR / RTL)',
      toolbar: {
        title: 'Locale',
        icon: 'globe',
        items: [
          { value: 'ru-RU', title: 'ru-RU (Пн)' },
          { value: 'en-US', title: 'en-US (Вс)' },
          { value: 'ar-EG', title: 'ar-EG (Сб, RTL)' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
    locale: 'ru-RU',
  },
  decorators: [withProviders],
  parameters: {
    controls: {
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo',
    },
  },
};

export default preview;
