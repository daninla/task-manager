import type { Project } from '@task-manager/shared';

/** The first letter on a color derived from the ID, so every project is easy to spot. */
export function ProjectBadge({
  project,
  size = 'sm',
}: {
  project: Pick<Project, 'id' | 'name'>;
  size?: 'sm' | 'lg';
}) {
  const hue = hueFromId(project.id);
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center font-semibold ${
        size === 'lg' ? 'size-11 rounded-xl text-lg' : 'size-5 rounded-md text-[0.6875rem]'
      }`}
      style={{
        backgroundColor: `light-dark(oklch(0.9 0.06 ${hue}), oklch(0.36 0.07 ${hue}))`,
        color: `light-dark(oklch(0.4 0.1 ${hue}), oklch(0.9 0.07 ${hue}))`,
      }}
    >
      {Array.from(project.name)[0]?.toUpperCase()}
    </span>
  );
}

function hueFromId(id: string): number {
  let hash = 0;
  for (const char of id) {
    hash = (hash * 31 + char.charCodeAt(0)) % 9973;
  }
  // The golden angle spreads neighbouring hashes across the color wheel.
  return Math.round((hash * 137.5) % 360);
}
