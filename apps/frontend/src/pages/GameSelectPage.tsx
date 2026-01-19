import { Card, Text, Group, Badge, Container, Title, SimpleGrid } from '@mantine/core'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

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
      <Title order={1} mb="xl">Select Game</Title>
      <SimpleGrid cols={{ base: 1, sm: 2 }}>
        {games.map((game) => (
          <Card key={game.id} shadow="sm" padding="lg" withBorder>
            <Title order={3} mb="xs">
              {isZh && game.nameZh ? game.nameZh : game.name}
            </Title>
            {isZh && game.nameZh && (
              <Text size="sm" c="dimmed" mb="md">{game.name}</Text>
            )}
            <Group gap="xs">
              {game.servers.map((server) => (
                <Badge
                  key={server.id}
                  variant="light"
                  color="yellow"
                  size="lg"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleServerSelect(game.slug, server.slug)}
                >
                  {isZh && server.nameZh ? server.nameZh : server.name}
                </Badge>
              ))}
            </Group>
          </Card>
        ))}
      </SimpleGrid>
    </Container>
  )
}
