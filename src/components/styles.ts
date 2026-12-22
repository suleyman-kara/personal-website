// Shared class strings. Hairline 1px borders over heavy shadows.
export const card =
  'rounded-2xl bg-card border border-line/90 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]';
// Shared hover/press polish. Lift: project-family cards. Press: primary/secondary buttons.
export const lift =
  'transition-[transform,border-color] duration-200 ease-out-expo hover:-translate-y-0.5 hover:border-line-strong';
export const press = 'transition-[color,background-color,border-color,transform] duration-200 ease-out-expo active:scale-[0.98]';
export const nudgeRight = 'transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5';
export const nudgeLeft = 'transition-transform duration-200 ease-out-expo group-hover:-translate-x-0.5';
export const nudgeUpRight = `${nudgeRight} group-hover:-translate-y-0.5`;
export const chip = 'inline-flex items-center rounded-full bg-chip border border-line/60 text-muted font-mono text-[11px] font-medium px-2.5 py-1';
export const primaryBtn = `group inline-flex items-center gap-2 rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-white dark:bg-[#F59E0B] dark:hover:bg-[#FBBF24] dark:text-[#0B0D14] font-semibold px-6 py-3 ${press}`;
export const secondaryBtn = `group inline-flex items-center gap-1.5 rounded-full bg-card border border-line hover:border-line-strong text-ink font-medium px-6 py-3 ${press}`;
export const textLink = 'group inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline';

/** Accent badge. The thin ring keeps its shape visible on the light theme, where the tint is close to the page. */
export const badge = 'rounded-full bg-tint text-accent ring-1 ring-inset ring-accent/20 dark:ring-0';
