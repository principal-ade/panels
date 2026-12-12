import { Theme } from '@principal-ade/industry-theme';

/**
 * Maps industry-theme Theme object to panel-specific CSS variables
 */
export function mapThemeToPanelVars(theme: Theme): Record<string, string> {
  return {
    '--panel-background': theme.colors.background,
    '--panel-border': theme.colors.border,
    '--panel-handle': theme.colors.backgroundSecondary,
    '--panel-handle-hover': theme.colors.backgroundHover,
    '--panel-handle-active': theme.colors.primary,
    '--panel-button-bg': theme.colors.surface,
    '--panel-button-hover': theme.colors.backgroundHover,
    '--panel-button-border': theme.colors.border,
    '--panel-button-icon': theme.colors.textSecondary,
    '--panel-accent-bg': theme.colors.backgroundSelected,
    '--panel-text': theme.colors.text,
    '--panel-text-secondary': theme.colors.textSecondary,
    '--panel-focus-ring': theme.colors.focusRing,
    '--panel-handle-bar': theme.colors.borderStrong,
    '--panel-handle-bar-hover': theme.colors.textSecondary,
    // Edit mode: the dimmed backdrop and the tint on a slot under the pointer
    '--panel-edit-backdrop': theme.colors.backgroundActive,
    '--panel-edit-slot-hover': theme.colors.backgroundSelected,
  };
}

/**
 * Maps industry-theme Theme object to tab-specific CSS variables
 */
export function mapThemeToTabVars(theme: Theme): Record<string, string> {
  return {
    '--tab-list-bg': theme.colors.backgroundSecondary,
    '--tab-border': theme.colors.border,
    '--tab-bg': theme.colors.surface,
    '--tab-bg-hover': theme.colors.backgroundHover,
    '--tab-bg-active': theme.colors.primary,
    '--tab-text': theme.colors.textSecondary,
    '--tab-text-hover': theme.colors.text,
    '--tab-text-active': theme.colors.textOnPrimary,
    '--tab-icon-color': theme.colors.textTertiary,
    '--tab-icon-active': theme.colors.textOnPrimary,
    '--tab-border-hover': theme.colors.textSecondary,
    '--tab-border-active': theme.colors.primary,
    '--tab-focus': theme.colors.focusRing,
    '--tab-content-bg': theme.colors.background,
    '--tab-empty-text': theme.colors.textMuted,
    '--tab-font-family': theme.fonts.body,
    '--tab-font-size': '11px',
    '--tab-font-weight': String(theme.fontWeights.medium),
    // Mobile-specific variables (transparent background, so text/icons are primary colored)
    '--mobile-tab-text-active': theme.colors.primaryText,
    '--mobile-tab-icon-active': theme.colors.primaryText,
  };
}
