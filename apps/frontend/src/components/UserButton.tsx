import { Avatar, UnstyledButton, Menu, Text, Group, Loader } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { useSession, signOut, authClient } from '../lib/auth-client'
import { AccountManagementModal } from './AccountManagementModal'
import { AnonymousUpgradeModal } from './AnonymousUpgradeModal'
import { AuthModal } from './AuthModal'

export function UserButton() {
  const { data: session, isPending } = useSession()
  const [accountModalOpened, accountModalHandlers] = useDisclosure(false)
  const [upgradeModalOpened, upgradeModalHandlers] = useDisclosure(false)
  const [authModalOpened, authModalHandlers] = useDisclosure(false)

  if (isPending) {
    return <Loader size="sm" />
  }

  if (!session?.user) {
    return (
      <>
        <UnstyledButton onClick={authModalHandlers.open}>
          <Group gap="xs">
            <Avatar size="sm" color="yellow">?</Avatar>
            <Text size="sm">Sign In</Text>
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

  const handleSignInAnonymously = async () => {
    await authClient.signIn.anonymous()
  }

  return (
    <>
      <Menu shadow="md" width={200}>
        <Menu.Target>
          <UnstyledButton>
            <Group gap="xs">
              <Avatar
                size="sm"
                src={user.image}
                color="yellow"
              >
                {user.name?.[0]?.toUpperCase() || '?'}
              </Avatar>
              <Text size="sm">{isAnonymous ? 'Anonymous' : user.name}</Text>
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
          <Menu.Item color="red" onClick={handleSignOut}>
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
