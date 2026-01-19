import { Button, Container, Title, Group, Text, Paper } from '@mantine/core'
import { useParams } from 'react-router-dom'
import { AnonymousWarningBanner } from '../components/AnonymousWarningBanner'

export function AnalyticsPage() {
  const { gameSlug, serverSlug, topicSlug } = useParams()

  const handleSubmitReport = () => {
    // TODO: Open report submission modal
    console.log('Submit report clicked')
  }

  return (
    <Container size="lg" py="xl">
      <AnonymousWarningBanner />

      <Group justify="space-between" align="center" mb="xl">
        <div>
          <Title order={1}>{topicSlug}</Title>
          <Text c="dimmed" size="sm">
            {gameSlug} / {serverSlug}
          </Text>
        </div>
        <Button color="yellow" onClick={handleSubmitReport}>
          Submit New
        </Button>
      </Group>

      <Paper shadow="sm" p="xl" withBorder>
        <Text c="dimmed" ta="center">
          Analytics data will be displayed here
        </Text>
      </Paper>
    </Container>
  )
}
