import {
  Modal,
  Tabs,
  TextInput,
  PasswordInput,
  Button,
  Stack,
  Text,
  Divider,
} from '@mantine/core'
import { useForm } from '@mantine/form'
import { useState } from 'react'
import { authClient } from '../lib/auth-client'

interface AuthModalProps {
  opened: boolean
  onClose: () => void
}

export function AuthModal({ opened, onClose }: AuthModalProps) {
  return (
    <Modal opened={opened} onClose={onClose} title="Sign In" size="sm">
      <Tabs defaultValue="signin">
        <Tabs.List>
          <Tabs.Tab value="signin">Sign In</Tabs.Tab>
          <Tabs.Tab value="signup">Sign Up</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="signin" pt="md">
          <SignInForm onSuccess={onClose} />
        </Tabs.Panel>

        <Tabs.Panel value="signup" pt="md">
          <SignUpForm onSuccess={onClose} />
        </Tabs.Panel>
      </Tabs>
    </Modal>
  )
}

function SignInForm({ onSuccess }: { onSuccess: () => void }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const form = useForm({
    initialValues: {
      email: '',
      password: '',
    },
  })

  const handleSubmit = async (values: typeof form.values) => {
    setLoading(true)
    setError(null)
    try {
      const result = await authClient.signIn.email({
        email: values.email,
        password: values.password,
      })
      if (result.error) {
        setError(result.error.message || 'Invalid credentials')
      } else {
        onSuccess()
      }
    } catch (err) {
      setError('Failed to sign in')
    } finally {
      setLoading(false)
    }
  }

  const handleOAuthSignIn = async (provider: 'google' | 'github') => {
    setLoading(true)
    try {
      await authClient.signIn.social({
        provider,
        callbackURL: window.location.href,
      })
    } finally {
      setLoading(false)
    }
  }

  const handleAnonymousSignIn = async () => {
    setLoading(true)
    try {
      await authClient.signIn.anonymous()
      onSuccess()
    } finally {
      setLoading(false)
    }
  }

  return (
    <Stack>
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack>
          <TextInput
            label="Email"
            placeholder="your@email.com"
            required
            {...form.getInputProps('email')}
          />
          <PasswordInput
            label="Password"
            placeholder="Your password"
            required
            {...form.getInputProps('password')}
          />
          {error && (
            <Text c="red" size="sm">
              {error}
            </Text>
          )}
          <Button type="submit" loading={loading}>
            Sign In
          </Button>
        </Stack>
      </form>

      <Divider label="or" labelPosition="center" />

      <Button
        variant="outline"
        onClick={() => handleOAuthSignIn('google')}
        disabled={loading}
      >
        Continue with Google
      </Button>
      <Button
        variant="outline"
        onClick={() => handleOAuthSignIn('github')}
        disabled={loading}
      >
        Continue with GitHub
      </Button>

      <Divider label="or" labelPosition="center" />

      <Button
        variant="subtle"
        onClick={handleAnonymousSignIn}
        disabled={loading}
      >
        Continue Anonymously
      </Button>
    </Stack>
  )
}

function SignUpForm({ onSuccess }: { onSuccess: () => void }) {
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
      const result = await authClient.signUp.email({
        email: values.email,
        password: values.password,
        name: values.name,
      })
      if (result.error) {
        setError(result.error.message || 'Failed to sign up')
      } else {
        onSuccess()
      }
    } catch (err) {
      setError('Failed to sign up')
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
          Sign Up
        </Button>
      </Stack>
    </form>
  )
}
