import { Button, Container, Title, Group, Text, Paper, Box } from '@mantine/core'
import { useParams } from 'react-router-dom'
import { AnonymousWarningBanner } from '../components/AnonymousWarningBanner'
import { colors } from '../lib/theme'

export function AnalyticsPage() {
  const { gameSlug, serverSlug, topicSlug } = useParams()

  const handleSubmitReport = () => {
    // TODO: Open report submission modal
    console.log('Submit report clicked')
  }

  // Format topic name for display
  const formatTopicName = (slug: string | undefined) => {
    if (!slug) return ''
    return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
  }

  return (
    <Container size="lg" py="xl">
      <AnonymousWarningBanner />

      {/* Breadcrumb */}
      <Text size="xs" c={colors.secondaryLabel} tt="uppercase" mb="xs" style={{ letterSpacing: '0.05em' }}>
        {gameSlug} » {serverSlug} » {topicSlug}
      </Text>

      <Group justify="space-between" align="flex-start" mb="xl">
        <div>
          {/* Tech-deco header */}
          <Group gap="sm" mb="xs">
            <Box style={{ width: 4, height: 32, backgroundColor: colors.electricYellow }} />
            <Title order={1} c={colors.primaryInk} fw={700}>
              {formatTopicName(topicSlug)}
            </Title>
          </Group>
          <Text size="xs" c={colors.secondaryLabel} tt="uppercase" style={{ letterSpacing: '0.1em' }}>
            //REF:ANALYTICS-{topicSlug?.toUpperCase()}-01
          </Text>
        </div>
        <Button
          onClick={handleSubmitReport}
          styles={{
            root: {
              backgroundColor: colors.electricYellow,
              color: colors.primaryInk,
              borderRadius: 999,
              fontWeight: 600,
              '&:hover': {
                backgroundColor: '#E0D324',
              },
            },
          }}
        >
          + Submit New
        </Button>
      </Group>

      <Paper
        p="xl"
        style={{
          backgroundColor: colors.techGrayLight,
          border: `1px solid ${colors.separatorGray}`,
          position: 'relative',
          minHeight: 300,
        }}
      >
        {/* Decorative corners */}
        <Box
          style={{
            position: 'absolute',
            top: 8,
            left: 8,
            width: 16,
            height: 16,
            borderLeft: `2px solid ${colors.separatorGray}`,
            borderTop: `2px solid ${colors.separatorGray}`,
          }}
        />
        <Box
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            width: 16,
            height: 16,
            borderRight: `2px solid ${colors.separatorGray}`,
            borderTop: `2px solid ${colors.separatorGray}`,
          }}
        />
        <Box
          style={{
            position: 'absolute',
            bottom: 8,
            left: 8,
            width: 16,
            height: 16,
            borderLeft: `2px solid ${colors.separatorGray}`,
            borderBottom: `2px solid ${colors.separatorGray}`,
          }}
        />
        <Box
          style={{
            position: 'absolute',
            bottom: 8,
            right: 8,
            width: 16,
            height: 16,
            borderRight: `2px solid ${colors.separatorGray}`,
            borderBottom: `2px solid ${colors.separatorGray}`,
          }}
        />

        {/* Placeholder content */}
        <Box
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 250,
          }}
        >
          <Text size="xs" c={colors.secondaryLabel} tt="uppercase" mb="sm" style={{ letterSpacing: '0.1em' }}>
            //DATA-LOADING
          </Text>
          <Text c={colors.secondaryLabel} ta="center">
            Analytics data will be displayed here
          </Text>
        </Box>
      </Paper>
    </Container>
  )
}
