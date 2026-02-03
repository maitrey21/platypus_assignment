import { StyleSheet } from 'react-native';

// Color Palette
export const colors = {
    primary: '#2563EB',
    primaryDark: '#1E40AF',
    white: '#FFFFFF',
    black: '#000000',
    textPrimary: '#1F2937',
    textSecondary: '#6B7280',
    textLight: '#9CA3AF',
    background: '#F9FAFB',
    cardBackground: '#FFFFFF',
    border: '#E5E7EB',
    borderLight: '#F3F4F6',
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    shadow: '#000000',
};

// Typography
export const typography = {
    h1: {
        fontSize: 32,
        fontWeight: '700',
        color: colors.textPrimary,
        lineHeight: 40,
    },
    h2: {
        fontSize: 24,
        fontWeight: '700',
        color: colors.textPrimary,
        lineHeight: 32,
    },
    h3: {
        fontSize: 20,
        fontWeight: '600',
        color: colors.textPrimary,
        lineHeight: 28,
    },
    h4: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.textPrimary,
        lineHeight: 24,
    },
    body: {
        fontSize: 16,
        fontWeight: '400',
        color: colors.textPrimary,
        lineHeight: 24,
    },
    bodySmall: {
        fontSize: 14,
        fontWeight: '400',
        color: colors.textSecondary,
        lineHeight: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.textSecondary,
        lineHeight: 20,
    },
    caption: {
        fontSize: 12,
        fontWeight: '400',
        color: colors.textLight,
        lineHeight: 16,
    },
};

// Spacing
export const spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
};

// Border Radius
export const borderRadius = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    full: 9999,
};

// Shadows
export const shadows = {
    small: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    medium: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 4,
    },
    large: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 8,
    },
};

// Common Styles
export const commonStyles = StyleSheet.create({
    // Containers
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    screenPadding: {
        padding: spacing.lg,
    },

    // Buttons
    buttonPrimary: {
        backgroundColor: colors.primary,
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: borderRadius.md,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonPrimaryText: {
        color: colors.white,
        fontSize: 16,
        fontWeight: '600',
    },
    buttonSecondary: {
        backgroundColor: colors.white,
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: borderRadius.md,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.border,
    },
    buttonSecondaryText: {
        color: colors.primary,
        fontSize: 16,
        fontWeight: '600',
    },

    // Inputs
    input: {
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: borderRadius.sm,
        paddingVertical: 12,
        paddingHorizontal: 16,
        fontSize: 16,
        color: colors.textPrimary,
    },
    inputLabel: {
        ...typography.label,
        marginBottom: spacing.sm,
    },
    inputContainer: {
        marginBottom: spacing.lg,
    },

    // Cards
    card: {
        backgroundColor: colors.cardBackground,
        borderRadius: borderRadius.md,
        padding: spacing.lg,
        ...shadows.medium,
    },
    cardImage: {
        width: '100%',
        height: 180,
        borderRadius: borderRadius.md,
    },

    // Text
    heading1: typography.h1,
    heading2: typography.h2,
    heading3: typography.h3,
    heading4: typography.h4,
    bodyText: typography.body,
    bodyTextSmall: typography.bodySmall,
    labelText: typography.label,
    captionText: typography.caption,

    // Layout
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rowBetween: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    centered: {
        alignItems: 'center',
        justifyContent: 'center',
    },

    // Floating Action Button
    fab: {
        position: 'absolute',
        right: spacing.xl,
        bottom: spacing.xl,
        backgroundColor: colors.primary,
        paddingVertical: 14,
        paddingHorizontal: 22,
        borderRadius: borderRadius.xl,
        flexDirection: 'row',
        alignItems: 'center',
        ...shadows.large,
    },
    fabText: {
        color: colors.white,
        fontSize: 16,
        fontWeight: '600',
        marginLeft: spacing.sm,
    },
});
