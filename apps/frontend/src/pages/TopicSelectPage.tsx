import { Card, Container, Title, SimpleGrid, Text, Group, Box, UnstyledButton } from '@mantine/core'
import { useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { colors } from '../lib/theme'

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
    name: 'drop-rates',
    description: 'drop-rates',
  },
  {
    id: '2',
    slug: 'gacha',
    name: 'gacha',
    description: 'gacha',
  },
]

export function TopicSelectPage() {
  const navigate = useNavigate()
  const { gameSlug, serverSlug } = useParams()
  const { t } = useTranslation()

  const handleTopicSelect = (topicSlug: string) => {
    navigate(`/${gameSlug}/${serverSlug}/${topicSlug}`)
  }

  return (
    <Container size="md" py="xl">
      {/* Breadcrumb */}
      <Text size="xs" c={colors.secondaryLabel} tt="uppercase" mb="xs" style={{ letterSpacing: '0.05em' }}>
        {gameSlug} » {serverSlug}
      </Text>

      {/* Tech-deco header */}
      <Group gap="sm" mb="xs">
        <Box style={{ width: 4, height: 32, backgroundColor: colors.electricYellow }} />
        <Title order={1} c={colors.primaryInk} fw={700}>{t('topic-select-title')}</Title>
      </Group>
      <Text size="xs" c={colors.secondaryLabel} tt="uppercase" mb="xl" style={{ letterSpacing: '0.1em' }}>
        {t('topic-select-ref-code')}
      </Text>

      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }}>
        {topics.map((topic) => (
          <UnstyledButton
            key={topic.id}
            onClick={() => handleTopicSelect(topic.slug)}
            style={{ width: '100%' }}
          >
            <Card
              padding="lg"
              style={{
                backgroundColor: colors.techGrayLight,
                border: `1px solid ${colors.separatorGray}`,
                cursor: 'pointer',
                transition: 'all 150ms ease',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Decorative element */}
              <Box
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: 40,
                  height: 40,
                  backgroundColor: colors.electricYellow,
                  clipPath: 'polygon(100% 0, 0 0, 100% 100%)',
                  opacity: 0.5,
                }}
              />

              {/* Tech label */}
              <Text size="xs" c={colors.secondaryLabel} tt="uppercase" mb="xs" style={{ letterSpacing: '0.05em' }}>
                {topic.slug.toUpperCase()}
              </Text>

              <Title order={4} mb="xs" c={colors.primaryInk} fw={700}>
                {t(`topics-${topic.name}-name`)}
              </Title>
              <Text size="sm" c={colors.secondaryLabel}>{t(`topics-${topic.description}-description`)}</Text>

              {/* Arrow indicator */}
              <Text
                size="lg"
                c={colors.electricYellow}
                fw={700}
                mt="md"
                style={{ letterSpacing: '0.1em' }}
              >
                »
              </Text>
            </Card>
          </UnstyledButton>
        ))}
      </SimpleGrid>
    </Container>
  )
}
