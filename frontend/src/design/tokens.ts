/**
 * Design Tokens - Based on Figma Design & UI Screenshots
 * 
 * These tokens match the visual design from the Figma mockups and screenshots:
 * - Warm light beige background
 * - Dark green primary color
 * - Rounded corners (pill buttons, soft cards)
 * - Consistent typography and spacing
 */

export const colors = {
  // Background
  background: '#faf9f6', // Warm light beige/cream from screenshots
  backgroundSecondary: '#f5f4f1',
  
  // Text
  textPrimary: '#1a1a1a', // Dark gray for headings
  textSecondary: '#6b7280', // Medium gray for secondary text
  textTertiary: '#9ca3af', // Light gray for hints/tertiary
  
  // Primary (Green)
  primary: '#2d3a2e', // Dark green from screenshots (buttons, active states)
  primaryLight: '#5a8f5f', // Lighter green for accents
  primaryMuted: '#6B906B', // Muted green for welcome screen logo and primary button
  primaryHover: '#1f2a20',
  
  // Feature button background (from welcome screen)
  featureButtonBg: '#F8F7F2', // Very light beige
  
  // Cards & Surfaces
  card: '#ffffff',
  cardBorder: 'rgba(0, 0, 0, 0.08)',
  
  // Status Colors
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  
  // Plant Tag Colors (from Live View screenshots)
  tagMint: '#d1fae5', // Light green
  tagRosemary: '#e9d5ff', // Light purple
  tagVine: '#fef3c7', // Light yellow
  
  // Interactive
  border: 'rgba(0, 0, 0, 0.1)',
  borderLight: 'rgba(0, 0, 0, 0.05)',
};

export const typography = {
  fontFamily: {
    sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'sans-serif'],
  },
  fontSize: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem', // 36px
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const spacing = {
  xs: '0.25rem',   // 4px
  sm: '0.5rem',    // 8px
  md: '1rem',      // 16px
  lg: '1.5rem',    // 24px
  xl: '2rem',      // 32px
  '2xl': '3rem',   // 48px
  '3xl': '4rem',   // 64px
};

export const borderRadius = {
  sm: '0.375rem',   // 6px
  md: '0.5rem',     // 8px
  lg: '0.75rem',    // 12px
  xl: '1rem',       // 16px
  '2xl': '1.25rem', // 20px
  '3xl': '1.5rem',  // 24px
  full: '9999px',   // Pill shape
};

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
};

export const transitions = {
  fast: '150ms',
  normal: '200ms',
  slow: '300ms',
};

