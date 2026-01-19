import {
  Box,
  Button,
  Divider,
  Modal,
  PasswordInput,
  Stack,
  Tabs,
  Text,
  TextInput,
} from '@mantine/core'
import { useForm } from '@mantine/form'
import { useState } from 'react'
import TdesignLogin from '~icons/tdesign/login'
import TdesignUserPassword from '~icons/tdesign/user-password'
import { authClient } from '../lib/auth-client'
import { colors } from '../lib/theme'
import { TechButton } from './TechButton'

function isPasskeySupported(): boolean {
  return typeof window !== 'undefined' &&
    typeof window.PublicKeyCredential !== 'undefined'
}

interface AuthModalProps {
  opened: boolean
  onClose: () => void
}

export function AuthModal({ opened, onClose }: AuthModalProps) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Authentication"
      size="md"
      centered
    >
      <Tabs
        defaultValue="signin"
        variant="outline"
        color="electricYellow" 
      >
        <Tabs.List grow>
          <Tabs.Tab value="signin">Sign In</Tabs.Tab>
          <Tabs.Tab value="signup">Register</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="signin" pt="lg">
          <SignInForm onSuccess={onClose} />
        </Tabs.Panel>

        <Tabs.Panel value="signup" pt="lg">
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



  const handlePasskeySignIn = async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await authClient.signIn.passkey()
      if (result?.error) {
        setError(result.error.message || 'Passkey sign in failed')
      } else {
        onSuccess()
      }
    } catch (err) {
      setError('Passkey sign in failed or was cancelled')
    } finally {
      setLoading(false)
    }
  }

  const passkeySupported = isPasskeySupported()

  const inputStyles = {
    input: {
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      borderColor: colors.separatorGray,
      color: colors.inverseInk,
      '&::placeholder': { color: colors.secondaryLabel },
      '&:focus': { borderColor: colors.electricYellow },
    },
    label: { color: colors.inverseInk, fontWeight: 500 },
  }

  return (
    <Stack>
      {passkeySupported && (
        <>
          <TechButton onClick={handlePasskeySignIn} loading={loading} disabled={loading} icon={
            <TdesignUserPassword className='size-4' />
          }>
            Sign in with Passkey
          </TechButton>

          <Divider label="or" labelPosition="center" styles={{ label: { color: colors.secondaryLabel } }} />
        </>
      )}

      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack>
          <TextInput
            label="Email"
            placeholder="your@email.com"
            required
            styles={inputStyles}
            {...form.getInputProps('email')}
          />
          <PasswordInput
            label="Password"
            placeholder="Your password"
            required
            styles={{
              ...inputStyles,
              innerInput: { color: colors.inverseInk },
              visibilityToggle: { color: colors.secondaryLabel },
            }}
            {...form.getInputProps('password')}
          />
          {error && (
            <Text c="#FF6B6B" size="sm">
              {error}
            </Text>
          )}
          <TechButton onClick={form.onSubmit(handleSubmit)} loading={loading} disabled={loading} icon={
            <TdesignLogin className='size-4' />}>
            Sign In
          </TechButton>
        </Stack>
      </form>

      <Divider label="or" labelPosition="center" styles={{ label: { color: colors.secondaryLabel } }} />

      <Button
        variant="outline"
        onClick={() => handleOAuthSignIn('google')}
        disabled={loading}
        styles={{
          root: {
            borderColor: colors.separatorGray,
            color: colors.inverseInk,
            borderRadius: 999,
            '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.05)' },
          },
        }}
      >
        Continue with Google
      </Button>
      <Button
        variant="outline"
        onClick={() => handleOAuthSignIn('github')}
        disabled={loading}
        styles={{
          root: {
            borderColor: colors.separatorGray,
            color: colors.inverseInk,
            borderRadius: 999,
            '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.05)' },
          },
        }}
      >
        Continue with GitHub
      </Button>
    </Stack>
  )
}

function SignUpForm({ onSuccess }: { onSuccess: () => void }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [signedUp, setSignedUp] = useState(false)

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
        setSignedUp(true)
      }
    } catch (err) {
      setError('Failed to sign up')
    } finally {
      setLoading(false)
    }
  }

  const handleRegisterPasskey = async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await authClient.passkey.addPasskey()
      if (result?.error) {
        setError(result.error.message || 'Failed to register passkey')
      } else {
        onSuccess()
      }
    } catch (err) {
      setError('Passkey registration failed or was cancelled')
    } finally {
      setLoading(false)
    }
  }

  const passkeySupported = isPasskeySupported()

  const inputStyles = {
    input: {
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      borderColor: colors.separatorGray,
      color: colors.inverseInk,
      '&::placeholder': { color: colors.secondaryLabel },
      '&:focus': { borderColor: colors.electricYellow },
    },
    label: { color: colors.inverseInk, fontWeight: 500 },
  }

  const passwordInputStyles = {
    ...inputStyles,
    innerInput: { color: colors.inverseInk },
    visibilityToggle: { color: colors.secondaryLabel },
  }

  if (signedUp) {
    return (
      <Stack>
        <Box
          p="md"
          style={{
            backgroundColor: colors.growthGreen,
            border: `1px solid ${colors.growthGreen}`,
          }}
        >
          <Text size="xs" fw={700} c={colors.primaryInk} tt="uppercase" mb={4}>
            //SUCCESS
          </Text>
          <Text size="sm" c={colors.primaryInk}>
            Your account has been created successfully.
          </Text>
        </Box>

        {passkeySupported && (
          <>
            <Text size="sm" c={colors.inverseInk}>
              Would you like to set up a passkey for faster sign-in next time?
            </Text>
            <Button
              onClick={handleRegisterPasskey}
              loading={loading}
              styles={{
                root: {
                  backgroundColor: colors.electricYellow,
                  color: colors.primaryInk,
                  borderRadius: 999,
                  '&:hover': { backgroundColor: '#E0D324' },
                },
              }}
            >
              Set up Passkey
            </Button>
          </>
        )}

        {error && (
          <Text c="#FF6B6B" size="sm">
            {error}
          </Text>
        )}

        <Button
          variant="subtle"
          onClick={onSuccess}
          styles={{
            root: {
              color: colors.secondaryLabel,
              '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.05)', color: colors.inverseInk },
            },
          }}
        >
          {passkeySupported ? 'Skip for now' : 'Continue'}
        </Button>
      </Stack>
    )
  }

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput
          label="Name"
          placeholder="Your name"
          required
          styles={inputStyles}
          {...form.getInputProps('name')}
        />
        <TextInput
          label="Email"
          placeholder="your@email.com"
          required
          styles={inputStyles}
          {...form.getInputProps('email')}
        />
        <PasswordInput
          label="Password"
          placeholder="Create a password"
          required
          styles={passwordInputStyles}
          {...form.getInputProps('password')}
        />
        <PasswordInput
          label="Confirm Password"
          placeholder="Confirm your password"
          required
          styles={passwordInputStyles}
          {...form.getInputProps('confirmPassword')}
        />
        {error && (
          <Text c="#FF6B6B" size="sm">
            {error}
          </Text>
        )}
        <Button
          type="submit"
          loading={loading}
          styles={{
            root: {
              backgroundColor: colors.electricYellow,
              color: colors.primaryInk,
              borderRadius: 999,
              '&:hover': { backgroundColor: '#E0D324' },
            },
          }}
        >
          Sign Up
        </Button>
      </Stack>
    </form>
  )
}
