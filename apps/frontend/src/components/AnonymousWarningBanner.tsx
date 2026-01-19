import { Box, Button, Group, Text } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { useSession } from '../lib/auth-client'
import { AnonymousUpgradeModal } from './AnonymousUpgradeModal'
import { colors } from '../lib/theme'

export function AnonymousWarningBanner() {
  const { data: session } = useSession()
  const [upgradeModalOpened, upgradeModalHandlers] = useDisclosure(false)

  if (!session?.user?.isAnonymous) {
    return null
  }

  return (
    <>
      <Box
        mb="md"
        p="md"
        style={{
          backgroundColor: colors.electricYellow,
          border: `1px solid ${colors.electricYellow}`,
          position: 'relative',
        }}
      >
        {/* Decorative corner */}
        <Box
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 8,
            height: '100%',
            backgroundColor: colors.primaryInk,
            opacity: 0.2,
          }}
        />

        <Group justify="space-between" align="center" pl="md">
          <Box>
            <Text size="xs" fw={700} c={colors.primaryInk} tt="uppercase" mb={4} style={{ letterSpacing: '0.05em' }}>
              //WARNING: Anonymous Account
            </Text>
            <Text size="sm" c={colors.primaryInk}>
              If you clear your browser storage, you may lose access to your reports and data.
            </Text>
          </Box>
          <Button
            size="xs"
            onClick={upgradeModalHandlers.open}
            styles={{
              root: {
                backgroundColor: colors.primaryInk,
                color: colors.inverseInk,
                borderRadius: 999,
                '&:hover': {
                  backgroundColor: '#444444',
                },
              },
            }}
          >
            Upgrade Account
          </Button>
        </Group>
      </Box>
      <AnonymousUpgradeModal
        opened={upgradeModalOpened}
        onClose={upgradeModalHandlers.close}
      />
    </>
  )
}
