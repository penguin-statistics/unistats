import { Box, Text, UnstyledButton } from "@mantine/core";
import clsx from "clsx";
import topographyPattern from "../assets/topography-masked.svg";
import { colors } from "../lib/theme";

interface TechButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function TechButton({
  children,
  onClick,
  disabled,
  loading,
  icon,
  className,
  style,
}: TechButtonProps) {
  return (
    <UnstyledButton
      onClick={onClick}
      disabled={disabled || loading}
      className={clsx("relative inline-flex items-center justify-end gap-3 h-10 min-w-45 rounded-full overflow-hidden transition-all", className)}
      style={{
        backgroundColor: colors.electricYellow,
        boxShadow: `0 4px 2px 0 ${colors.primaryInk}33`,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
        ...style,
      }}
    >
      {/* Topography pattern background */}
      <Box
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `url(${topographyPattern})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Inner border effect */}
      <Box
        className="absolute inset-0.5 rounded-full opacity-30 pointer-events-none"
        style={{
          border: `1px solid ${colors.primaryInk}`,
        }}
      />

      {/* Left decorative dashes */}
      <Box className="absolute left-5 top-1/2 -translate-y-1/2 flex items-center gap-1">
        <Box
          className="w-4 h-px opacity-20"
          style={{ backgroundColor: colors.primaryInk }}
        />
      </Box>

      {/* Button text */}
      <Text
        fw={700}
        size="md"
        c={colors.primaryInk}
        className="relative"
        style={{ letterSpacing: "-0.02em" }}
      >
        {loading ? "..." : children}
      </Text>

      {/* Icon circle */}
      <Box
        className="relative size-6 rounded-full flex items-center justify-center shrink-0 mr-2"
        style={{
          backgroundColor: colors.primaryInk,
          color: colors.inverseInk,
        }}
      >
        {icon}
      </Box>
    </UnstyledButton>
  );
}
