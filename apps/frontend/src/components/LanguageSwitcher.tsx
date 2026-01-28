import { Group, Menu, Text, UnstyledButton } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import TdesignCheck from '~icons/tdesign/check'
import TdesignTranslate1 from '~icons/tdesign/translate-1'
import { colors } from '../lib/theme'

const languages = [
  { code: 'en', label: 'English' },
  { code: 'zh', label: '中文' },
]

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation()

  const currentLanguage = languages.find((lang) =>
    i18n.language.startsWith(lang.code)
  ) || languages[0]

  const handleLanguageChange = (langCode: string) => {
    i18n.changeLanguage(langCode)
  }

  return (
    <Menu
      position="bottom-end"
      shadow="md"
      width={200}
      styles={{
        dropdown: {
          backgroundColor: colors.techGrayDark,
          border: `1px solid ${colors.separatorGray}`,
        },
        item: {
          color: colors.inverseInk,
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
          },
          '&[data-hovered]': {
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
          },
        },
      }}
    >
      <Menu.Target>
        <UnstyledButton
          style={{
            padding: '8px 12px',
            borderRadius: 9999,
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            border: `1px solid ${colors.separatorGray}`,
            transition: 'all 150ms ease',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
            },
          }}
        >
          <Group gap="xs">
            <TdesignTranslate1 className="size-4" style={{ color: colors.electricYellow }} />
            <Text size="sm" c={colors.inverseInk} fw={500}>
              {currentLanguage.label}
            </Text>
          </Group>
        </UnstyledButton>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Label style={{ color: colors.secondaryLabel, textTransform: 'uppercase', fontSize: 10 }}>
          {t('language-select')}
        </Menu.Label>
        {languages.map((lang) => (
          <Menu.Item
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            leftSection={
              i18n.language.startsWith(lang.code) ? (
                <TdesignCheck className="size-4" style={{ color: colors.electricYellow }} />
              ) : (
                <div style={{ width: 16 }} />
              )
            }
          >
            {lang.label}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  )
}
