import { Avatar, UnstyledButton, Menu, Text, Group, Loader, Box } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { useSession, signOut, authClient } from '../lib/auth-client'
import { AccountManagementModal } from './AccountManagementModal'
import { AnonymousUpgradeModal } from './AnonymousUpgradeModal'
import { AuthModal } from './AuthModal'
import { colors } from '../lib/theme'

export function UserButton() {
  const { data: session, isPending } = useSession()
  const [accountModalOpened, accountModalHandlers] = useDisclosure(false)
  const [upgradeModalOpened, upgradeModalHandlers] = useDisclosure(false)
  const [authModalOpened, authModalHandlers] = useDisclosure(false)

  if (isPending) {
    return <Loader size="sm" color={colors.electricYellow} />
  }

  if (!session?.user) {
    return (
      <>
        <UnstyledButton
          onClick={authModalHandlers.open}
          style={{
            padding: '6px 16px',
            backgroundColor: colors.electricYellow,
            borderRadius: 999,
            transition: 'all 150ms ease',
          }}
        >
          <Group gap="xs">
            <Text size="sm" fw={600} c={colors.primaryInk}>Sign In</Text>
          </Group>
        </UnstyledButton>
        <AuthModal opened={authModalOpened} onClose={authModalHandlers.close} />
      </>
    )
  }

  const user = session.user
  const isAnonymous = user.isAnonymous

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <>
      <Menu
        shadow="md"
        width={200}
        styles={{
          dropdown: {
            backgroundColor: colors.techGrayDark,
            border: `1px solid ${colors.separatorGray}`,
          },
          item: {
            color: colors.inverseInk,
            '&[data-hovered]': {
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
            },
          },
          label: {
            color: colors.secondaryLabel,
          },
          divider: {
            borderColor: colors.separatorGray,
          },
        }}
      >
        <Menu.Target>
          <UnstyledButton
            style={{
              padding: '4px 12px 4px 4px',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              borderRadius: 999,
              border: `1px solid ${colors.separatorGray}`,
            }}
          >
            <Group gap="xs">
              <Avatar
                size="sm"
                src={user.image}
                styles={{
                  root: {
                    backgroundColor: colors.electricYellow,
                    color: colors.primaryInk,
                  },
                }}
              >
                {user.name?.[0]?.toUpperCase() || '?'}
              </Avatar>
              <Text size="sm" fw={500} c={colors.inverseInk}>
                {isAnonymous ? 'Anonymous' : user.name}
              </Text>
            </Group>
          </UnstyledButton>
        </Menu.Target>

        <Menu.Dropdown>
          <Menu.Label>Account</Menu.Label>
          {isAnonymous ? (
            <Menu.Item onClick={upgradeModalHandlers.open}>
              Upgrade Account
            </Menu.Item>
          ) : (
            <Menu.Item onClick={accountModalHandlers.open}>
              Manage Account
            </Menu.Item>
          )}
          <Menu.Divider />
          <Menu.Item
            color="red"
            onClick={handleSignOut}
            styles={{
              item: {
                color: '#FF6B6B',
              },
            }}
          >
            Sign Out
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>

      <AccountManagementModal
        opened={accountModalOpened}
        onClose={accountModalHandlers.close}
      />
      <AnonymousUpgradeModal
        opened={upgradeModalOpened}
        onClose={upgradeModalHandlers.close}
      />
    </>
  )
}
