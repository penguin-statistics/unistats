import { Alert, Button, Group } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { useSession } from '../lib/auth-client'
import { AnonymousUpgradeModal } from './AnonymousUpgradeModal'

export function AnonymousWarningBanner() {
  const { data: session } = useSession()
  const [upgradeModalOpened, upgradeModalHandlers] = useDisclosure(false)

  if (!session?.user?.isAnonymous) {
    return null
  }

  return (
    <>
      <Alert color="yellow" mb="md" title="Anonymous Account">
        <Group justify="space-between" align="center">
          <span>
            You are using an anonymous account. If you clear your browser storage, you may lose access to your reports and data.
          </span>
          <Button
            size="xs"
            variant="filled"
            color="yellow"
            onClick={upgradeModalHandlers.open}
          >
            Upgrade Account
          </Button>
        </Group>
      </Alert>
      <AnonymousUpgradeModal
        opened={upgradeModalOpened}
        onClose={upgradeModalHandlers.close}
      />
    </>
  )
}
