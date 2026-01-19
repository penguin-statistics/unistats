import { Card, Text, Group, Container, Title, SimpleGrid, Box, UnstyledButton } from '@mantine/core'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { colors } from '../lib/theme'

interface GameServer {
  id: string
  slug: string
  name: string
  nameZh?: string
}

interface Game {
  id: string
  slug: string
  name: string
  nameZh?: string
  servers: GameServer[]
}

const games: Game[] = [
  {
    id: '1',
    slug: 'arknights-endfield',
    name: 'Arknights: Endfield',
    nameZh: '明日方舟：终末地',
    servers: [
      { id: '1', slug: 'cn', name: 'CN', nameZh: '国服' },
      { id: '2', slug: 'global', name: 'Global', nameZh: '国际服' },
    ],
  },
]

export function GameSelectPage() {
  const navigate = useNavigate()
  const { i18n } = useTranslation()
  const isZh = i18n.language.startsWith('zh')

  const handleServerSelect = (gameSlug: string, serverSlug: string) => {
    navigate(`/${gameSlug}/${serverSlug}`)
  }

  return (
    <Container size="md" py="xl">
      {/* Tech-deco header */}
      <Group gap="sm" mb="xs">
        <Box style={{ width: 4, height: 32, backgroundColor: colors.electricYellow }} />
        <Title order={1} c={colors.primaryInk} fw={700}>Select Game</Title>
      </Group>
      <Text size="xs" c={colors.secondaryLabel} tt="uppercase" mb="xl" style={{ letterSpacing: '0.1em' }}>
        //REF:GAME-SELECT-01
      </Text>

      <SimpleGrid cols={{ base: 1, sm: 2 }}>
        {games.map((game) => (
          <Card
            key={game.id}
            padding="lg"
            style={{
              backgroundColor: colors.techGrayLight,
              border: `1px solid ${colors.separatorGray}`,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Decorative crosshair */}
            <Box
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                width: 16,
                height: 16,
                opacity: 0.3,
              }}
            >
              <Box style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 1, backgroundColor: colors.primaryInk }} />
              <Box style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1, backgroundColor: colors.primaryInk }} />
            </Box>

            {/* Decorative tech label */}
            <Text size="xs" c={colors.secondaryLabel} tt="uppercase" mb="xs" style={{ letterSpacing: '0.05em' }}>
              {game.slug.toUpperCase()}
            </Text>

            <Title order={3} mb="xs" c={colors.primaryInk} fw={700}>
              {isZh && game.nameZh ? game.nameZh : game.name}
            </Title>
            {isZh && game.nameZh && (
              <Text size="sm" c={colors.secondaryLabel} mb="md">{game.name}</Text>
            )}

            {/* Separator line */}
            <Box style={{ height: 1, backgroundColor: colors.separatorGray, marginBottom: 16 }} />

            <Text size="xs" c={colors.secondaryLabel} tt="uppercase" mb="sm" fw={600}>
              Select Server
            </Text>

            <Group gap="sm">
              {game.servers.map((server) => (
                <UnstyledButton
                  key={server.id}
                  onClick={() => handleServerSelect(game.slug, server.slug)}
                  style={{
                    padding: '8px 20px',
                    backgroundColor: colors.electricYellow,
                    borderRadius: 999,
                    border: `2px solid ${colors.electricYellow}`,
                    boxShadow: `0 0 0 1px rgba(247, 233, 41, 0.3)`,
                    transition: 'all 150ms ease',
                  }}
                >
                  <Text size="sm" fw={600} c={colors.primaryInk}>
                    {isZh && server.nameZh ? server.nameZh : server.name}
                  </Text>
                </UnstyledButton>
              ))}
            </Group>
          </Card>
        ))}
      </SimpleGrid>
    </Container>
  )
}
