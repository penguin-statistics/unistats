import {
  Modal,
  Tabs,
  TextInput,
  PasswordInput,
  Button,
  Stack,
  Text,
  Divider,
  Group,
} from '@mantine/core'
import { useForm } from '@mantine/form'
import { useState } from 'react'
import { authClient } from '../lib/auth-client'

interface AnonymousUpgradeModalProps {
  opened: boolean
  onClose: () => void
}

export function AnonymousUpgradeModal({ opened, onClose }: AnonymousUpgradeModalProps) {
  return (
    <Modal opened={opened} onClose={onClose} title="Upgrade Your Account" size="md">
      <Stack>
        <Text size="sm" c="dimmed">
          Link your anonymous account to keep your data and access it from any device.
        </Text>
        <Tabs defaultValue="email">
          <Tabs.List>
            <Tabs.Tab value="email">Email & Password</Tabs.Tab>
            <Tabs.Tab value="oauth">OAuth</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value="email" pt="md">
            <EmailUpgradeSection onSuccess={onClose} />
          </Tabs.Panel>

          <Tabs.Panel value="oauth" pt="md">
            <OAuthUpgradeSection />
          </Tabs.Panel>
        </Tabs>
      </Stack>
    </Modal>
  )
}

function EmailUpgradeSection({ onSuccess }: { onSuccess: () => void }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const form = useForm({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    validate: {
      name: (value) => (value.length < 2 ? 'Name is too short' : null),
      email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
      password: (value) =>
        value.length < 8 ? 'Password must be at least 8 characters' : null,
      confirmPassword: (value, values) =>
        value !== values.password ? 'Passwords do not match' : null,
    },
  })

  const handleSubmit = async (values: typeof form.values) => {
    setLoading(true)
    setError(null)
    try {
      await authClient.linkAccount({
        provider: 'credential',
        email: values.email,
        password: values.password,
        name: values.name,
      })
      onSuccess()
    } catch (err) {
      setError('Failed to upgrade account. Email may already be in use.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput
          label="Name"
          placeholder="Your name"
          required
          {...form.getInputProps('name')}
        />
        <TextInput
          label="Email"
          placeholder="your@email.com"
          required
          {...form.getInputProps('email')}
        />
        <PasswordInput
          label="Password"
          placeholder="Create a password"
          required
          {...form.getInputProps('password')}
        />
        <PasswordInput
          label="Confirm Password"
          placeholder="Confirm your password"
          required
          {...form.getInputProps('confirmPassword')}
        />
        {error && (
          <Text c="red" size="sm">
            {error}
          </Text>
        )}
        <Button type="submit" loading={loading}>
          Link Email & Password
        </Button>
      </Stack>
    </form>
  )
}

function OAuthUpgradeSection() {
  const [loading, setLoading] = useState<string | null>(null)

  const providers = [
    { id: 'google', name: 'Google' },
    { id: 'github', name: 'GitHub' },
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

  return (
    <Stack>
      <Text size="sm" c="dimmed">
        Connect with a social account to upgrade your anonymous account.
      </Text>
      {providers.map((provider) => (
        <Button
          key={provider.id}
          variant="outline"
          loading={loading === provider.id}
          onClick={() => handleConnect(provider.id)}
          fullWidth
        >
          Continue with {provider.name}
        </Button>
      ))}
    </Stack>
  )
}
