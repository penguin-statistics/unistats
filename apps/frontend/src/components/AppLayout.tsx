import { AppShell, Group, Title, Text, Box } from '@mantine/core'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { UserButton } from './UserButton'
import { LanguageSwitcher } from './LanguageSwitcher'
import { colors } from '../lib/theme'

interface AppLayoutProps {
  children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const { t } = useTranslation()

  return (
    <AppShell
      header={{ height: 60 }}
      padding="md"
      styles={{
        main: {
          backgroundColor: colors.techGrayLight,
          minHeight: '100vh',
        },
      }}
    >
      <AppShell.Header
        style={{
          backgroundColor: colors.techGrayDark,
          borderBottom: `1px solid ${colors.separatorGray}`,
          // Diagonal stripe texture effect
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 10px,
            rgba(255, 255, 255, 0.02) 10px,
            rgba(255, 255, 255, 0.02) 20px
          )`,
        }}
      >
        <Group h="100%" px="lg" justify="space-between">
          <Link to="/" style={{ textDecoration: 'none' }}>
            <Group gap="xs">
              <Box
                style={{
                  width: 4,
                  height: 24,
                  backgroundColor: colors.electricYellow,
                }}
              />
              <Title order={3} c={colors.inverseInk} fw={700}>
                {t('header-title')}
              </Title>
              <Text size="xs" c={colors.secondaryLabel} tt="uppercase" style={{ letterSpacing: '0.1em' }}>
                {t('header-subtitle')}
              </Text>
            </Group>
          </Link>
          <Group gap="md">
            <LanguageSwitcher />
            <UserButton />
          </Group>
        </Group>
      </AppShell.Header>
      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  )
}
