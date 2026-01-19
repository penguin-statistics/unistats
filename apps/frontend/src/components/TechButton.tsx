import { UnstyledButton, Text, Group, Box } from '@mantine/core'
import { colors } from '../lib/theme'
import topographyPattern from '../assets/topography-masked.svg'

interface TechButtonProps {
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  loading?: boolean
  icon?: React.ReactNode
}

export function TechButton({ children, onClick, disabled, loading, icon }: TechButtonProps) {
  return (
    <UnstyledButton
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: 12,
        padding: '12px 16px 12px 48px',
        minWidth: 180,
        height: 52,
        backgroundColor: colors.electricYellow,
        borderRadius: 999,
        border: `3px solid ${colors.primaryInk}`,
        boxShadow: `0 4px 0 0 ${colors.primaryInk}`,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        transition: 'all 100ms ease',
        overflow: 'hidden',
      }}
    >
      {/* Topography pattern background */}
      <Box
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${topographyPattern})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.15,
          pointerEvents: 'none',
        }}
      />

      {/* Inner border effect */}
      <Box
        style={{
          position: 'absolute',
          inset: 4,
          border: `1.5px solid ${colors.primaryInk}`,
          borderRadius: 999,
          opacity: 0.3,
          pointerEvents: 'none',
        }}
      />

      {/* Left decorative dashes */}
      <Box
        style={{
          position: 'absolute',
          left: 20,
          top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: 4,
        }}
      >
        <Box style={{ width: 16, height: 2, backgroundColor: colors.primaryInk, opacity: 0.5 }} />
        <Box style={{ width: 24, height: 2, backgroundColor: colors.primaryInk, opacity: 0.5 }} />
      </Box>

      {/* Button text */}
      <Text
        fw={700}
        size="lg"
        c={colors.primaryInk}
        style={{
          position: 'relative',
          zIndex: 1,
          letterSpacing: '0.05em',
        }}
      >
        {loading ? '...' : children}
      </Text>

      {/* Icon circle */}
      {icon !== undefined ? (
        <Box
          style={{
            position: 'relative',
            zIndex: 1,
            width: 28,
            height: 28,
            borderRadius: '50%',
            backgroundColor: colors.primaryInk,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: colors.inverseInk,
            flexShrink: 0,
          }}
        >
          {icon}
        </Box>
      ) : (
        <Box
          style={{
            position: 'relative',
            zIndex: 1,
            width: 28,
            height: 28,
            borderRadius: '50%',
            backgroundColor: colors.primaryInk,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {/* Default checkmark icon */}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </Box>
      )}
    </UnstyledButton>
  )
}
