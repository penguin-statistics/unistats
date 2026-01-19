import { Card, Container, Title, SimpleGrid, Text } from '@mantine/core'
import { useNavigate, useParams } from 'react-router-dom'

interface Topic {
  id: string
  slug: string
  name: string
  description: string
}

const topics: Topic[] = [
  {
    id: '1',
    slug: 'drop-rates',
    name: 'Drop Rates',
    description: 'Stage drop rate statistics',
  },
  {
    id: '2',
    slug: 'gacha',
    name: 'Gacha',
    description: 'Gacha pull statistics',
  },
]

export function TopicSelectPage() {
  const navigate = useNavigate()
  const { gameSlug, serverSlug } = useParams()

  const handleTopicSelect = (topicSlug: string) => {
    navigate(`/${gameSlug}/${serverSlug}/${topicSlug}`)
  }

  return (
    <Container size="md" py="xl">
      <Title order={1} mb="xl">Select Topic</Title>
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }}>
        {topics.map((topic) => (
          <Card
            key={topic.id}
            shadow="sm"
            padding="lg"
            withBorder
            style={{ cursor: 'pointer' }}
            onClick={() => handleTopicSelect(topic.slug)}
          >
            <Title order={4} mb="xs">{topic.name}</Title>
            <Text size="sm" c="dimmed">{topic.description}</Text>
          </Card>
        ))}
      </SimpleGrid>
    </Container>
  )
}
