import {
  Modal,
  Tabs,
  TextInput,
  PasswordInput,
  Button,
  Stack,
  Group,
  Text,
  Card,
  Badge,
  ActionIcon,
  Divider,
} from '@mantine/core'
import { useForm } from '@mantine/form'
import { useState } from 'react'
import { authClient, useSession } from '../lib/auth-client'

interface AccountManagementModalProps {
  opened: boolean
  onClose: () => void
}

function isPasskeySupported(): boolean {
  return typeof window !== 'undefined' &&
    typeof window.PublicKeyCredential !== 'undefined'
}

export function AccountManagementModal({ opened, onClose }: AccountManagementModalProps) {
  const passkeySupported = isPasskeySupported()

  return (
    <Modal opened={opened} onClose={onClose} title="Account Settings" size="lg">
      <Tabs defaultValue="password">
        <Tabs.List>
          <Tabs.Tab value="password">Password</Tabs.Tab>
          {passkeySupported && <Tabs.Tab value="passkeys">Passkeys</Tabs.Tab>}
          <Tabs.Tab value="connections">Connections</Tabs.Tab>
          <Tabs.Tab value="sessions">Sessions</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="password" pt="md">
          <PasswordSection />
        </Tabs.Panel>

        {passkeySupported && (
          <Tabs.Panel value="passkeys" pt="md">
            <PasskeysSection />
          </Tabs.Panel>
        )}

        <Tabs.Panel value="connections" pt="md">
          <ConnectionsSection />
        </Tabs.Panel>

        <Tabs.Panel value="sessions" pt="md">
          <SessionsSection />
        </Tabs.Panel>
      </Tabs>
    </Modal>
  )
}

function PasswordSection() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const form = useForm({
    initialValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
    validate: {
      newPassword: (value) =>
        value.length < 8 ? 'Password must be at least 8 characters' : null,
      confirmPassword: (value, values) =>
        value !== values.newPassword ? 'Passwords do not match' : null,
    },
  })

  const handleSubmit = async (values: typeof form.values) => {
    setLoading(true)
    setSuccess(false)
    try {
      await authClient.changePassword({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      })
      setSuccess(true)
      form.reset()
    } catch (error) {
      form.setFieldError('currentPassword', 'Current password is incorrect')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <PasswordInput
          label="Current Password"
          placeholder="Enter current password"
          {...form.getInputProps('currentPassword')}
        />
        <PasswordInput
          label="New Password"
          placeholder="Enter new password"
          {...form.getInputProps('newPassword')}
        />
        <PasswordInput
          label="Confirm New Password"
          placeholder="Confirm new password"
          {...form.getInputProps('confirmPassword')}
        />
        {success && (
          <Text c="green" size="sm">
            Password changed successfully
          </Text>
        )}
        <Button type="submit" loading={loading}>
          Change Password
        </Button>
      </Stack>
    </form>
  )
}

function PasskeysSection() {
  const [passkeys, setPasskeys] = useState<Array<{
    id: string
    name: string | null
    createdAt: Date | null
  }>>([])
  const [loading, setLoading] = useState(true)
  const [adding, setAdding] = useState(false)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const loadPasskeys = async () => {
    setLoading(true)
    try {
      const result = await authClient.passkey.listUserPasskeys()
      if (result?.data) {
        setPasskeys(result.data)
      }
    } finally {
      setLoading(false)
    }
  }

  const handleAddPasskey = async () => {
    setAdding(true)
    setError(null)
    try {
      const result = await authClient.passkey.addPasskey()
      if (result?.error) {
        setError(result.error.message || 'Failed to add passkey')
      } else {
        await loadPasskeys()
      }
    } catch (err) {
      setError('Passkey registration failed or was cancelled')
    } finally {
      setAdding(false)
    }
  }

  const handleDeletePasskey = async (passkeyId: string) => {
    setDeleting(passkeyId)
    try {
      await authClient.passkey.deletePasskey({ id: passkeyId })
      setPasskeys((prev) => prev.filter((p) => p.id !== passkeyId))
    } finally {
      setDeleting(null)
    }
  }

  // Load passkeys on mount
  useState(() => {
    loadPasskeys()
  })

  if (loading) {
    return <Text>Loading passkeys...</Text>
  }

  return (
    <Stack>
      <Group justify="space-between">
        <Text size="sm" c="dimmed">
          Passkeys provide secure, passwordless sign-in using your device's biometrics or security key.
        </Text>
        <Button
          variant="filled"
          size="xs"
          loading={adding}
          onClick={handleAddPasskey}
        >
          Add Passkey
        </Button>
      </Group>
      {error && (
        <Text c="red" size="sm">
          {error}
        </Text>
      )}
      <Divider />
      {passkeys.map((passkey) => (
        <Card key={passkey.id} withBorder padding="sm">
          <Group justify="space-between">
            <Stack gap={4}>
              <Text size="sm" fw={500}>
                {passkey.name || 'Unnamed Passkey'}
              </Text>
              <Text size="xs" c="dimmed">
                Added: {passkey.createdAt
                  ? new Date(passkey.createdAt).toLocaleDateString()
                  : 'Unknown'}
              </Text>
            </Stack>
            <Button
              variant="outline"
              color="red"
              size="xs"
              loading={deleting === passkey.id}
              onClick={() => handleDeletePasskey(passkey.id)}
            >
              Remove
            </Button>
          </Group>
        </Card>
      ))}
      {passkeys.length === 0 && (
        <Text c="dimmed" ta="center">
          No passkeys registered. Add one for faster, more secure sign-in.
        </Text>
      )}
    </Stack>
  )
}

function ConnectionsSection() {
  const [loading, setLoading] = useState<string | null>(null)
  const { data: session } = useSession()

  const providers = [
    { id: 'google', name: 'Google', connected: false },
    { id: 'github', name: 'GitHub', connected: false },
  ]

  const handleConnect = async (providerId: string) => {
    setLoading(providerId)
    try {
      await authClient.signIn.social({
        provider: providerId as 'google' | 'github',
        callbackURL: window.location.href,
      })
    } finally {
      setLoading(null)
    }
  }

  const handleDisconnect = async (providerId: string) => {
    setLoading(providerId)
    try {
      await authClient.unlinkAccount({
        providerId,
      })
    } finally {
      setLoading(null)
    }
  }

  return (
    <Stack>
      <Text size="sm" c="dimmed">
        Connect your account with external providers for easier sign-in.
      </Text>
      {providers.map((provider) => (
        <Card key={provider.id} withBorder padding="sm">
          <Group justify="space-between">
            <Group>
              <Text fw={500}>{provider.name}</Text>
              {provider.connected && (
                <Badge color="green" size="sm">
                  Connected
                </Badge>
              )}
            </Group>
            {provider.connected ? (
              <Button
                variant="outline"
                color="red"
                size="xs"
                loading={loading === provider.id}
                onClick={() => handleDisconnect(provider.id)}
              >
                Disconnect
              </Button>
            ) : (
              <Button
                variant="outline"
                size="xs"
                loading={loading === provider.id}
                onClick={() => handleConnect(provider.id)}
              >
                Connect
              </Button>
            )}
          </Group>
        </Card>
      ))}
    </Stack>
  )
}

function SessionsSection() {
  const [sessions, setSessions] = useState<Array<{
    id: string
    userAgent: string | null
    ipAddress: string | null
    createdAt: Date
    current: boolean
  }>>([])
  const [loading, setLoading] = useState(true)
  const [revoking, setRevoking] = useState<string | null>(null)

  const loadSessions = async () => {
    setLoading(true)
    try {
      const result = await authClient.listSessions()
      if (result.data) {
        setSessions(result.data.map((s) => ({
          ...s,
          current: false, // Will be determined by comparing with current session
        })))
      }
    } finally {
      setLoading(false)
    }
  }

  const handleRevoke = async (sessionId: string) => {
    setRevoking(sessionId)
    try {
      await authClient.revokeSession({ token: sessionId })
      setSessions((prev) => prev.filter((s) => s.id !== sessionId))
    } finally {
      setRevoking(null)
    }
  }

  const handleRevokeAll = async () => {
    setRevoking('all')
    try {
      await authClient.revokeOtherSessions()
      await loadSessions()
    } finally {
      setRevoking(null)
    }
  }

  // Load sessions on mount
  useState(() => {
    loadSessions()
  })

  if (loading) {
    return <Text>Loading sessions...</Text>
  }

  return (
    <Stack>
      <Group justify="space-between">
        <Text size="sm" c="dimmed">
          Manage your active sessions across devices.
        </Text>
        <Button
          variant="outline"
          color="red"
          size="xs"
          loading={revoking === 'all'}
          onClick={handleRevokeAll}
        >
          Revoke All Others
        </Button>
      </Group>
      <Divider />
      {sessions.map((session) => (
        <Card key={session.id} withBorder padding="sm">
          <Group justify="space-between">
            <Stack gap={4}>
              <Text size="sm" fw={500}>
                {session.userAgent || 'Unknown Device'}
                {session.current && (
                  <Badge color="blue" size="xs" ml="xs">
                    Current
                  </Badge>
                )}
              </Text>
              <Text size="xs" c="dimmed">
                IP: {session.ipAddress || 'Unknown'} · Created:{' '}
                {new Date(session.createdAt).toLocaleDateString()}
              </Text>
            </Stack>
            {!session.current && (
              <Button
                variant="outline"
                color="red"
                size="xs"
                loading={revoking === session.id}
                onClick={() => handleRevoke(session.id)}
              >
                Revoke
              </Button>
            )}
          </Group>
        </Card>
      ))}
      {sessions.length === 0 && (
        <Text c="dimmed" ta="center">
          No active sessions found.
        </Text>
      )}
    </Stack>
  )
}
