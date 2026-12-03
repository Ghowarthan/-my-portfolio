import blueImage from './images/blue.png';
import greyImage from './images/grey.png';
import redImage from './images/red.png';
import yellowImage from './images/yellow.png';

export type ProfileType = 'recruiter' | 'developer' | 'stalker' | 'adventurer';

export interface ProfileConfig {
  name: ProfileType;
  image: string;
  backgroundGif: string;
}

export const profiles: ProfileConfig[] = [
  {
    name: 'recruiter',
    image: blueImage,
    backgroundGif: "https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExOTZ5eWwwbjRpdWM1amxyd3VueHhteTVzajVjeGZtZGJ1dDc4MXMyNCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9dg/16u7Ifl2T4zYfQ932F/giphy.gif" // Dark storm clouds
  },
  {
    name: 'developer',
    image: greyImage,
    backgroundGif: "https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExNGNidDl5emZpejY2eGFxa2I4NW0zZGNpbWRlbnBrZ3N2dWhhbzM1MyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/TFPdmm3rdzeZ0kP3zG/giphy.gif" // Flickering neon lights
  },
  {
    name: 'stalker',
    image: redImage,
    // The previous GIF for this profile was removed from Giphy (404), which left a blank banner.
    backgroundGif: "https://media.giphy.com/media/xT9IgzoKnwFNmISR8I/giphy.gif"
  },
  {
    name: 'adventurer',
    image: yellowImage,
    backgroundGif: "https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExbmxib24ycWo2cjlmazh0NGV5NTZ2Mzd2YWY0M2tvam9oYXBwYW1ocCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ERKMnDK6tkzJe8YVa3/giphy-downsized-large.gif" // Dark ocean waves at night
  }
];

export const DEFAULT_PROFILE: ProfileType = 'recruiter';

/** Maps a URL segment (including the legacy "adventure" spelling) to a known profile. */
export function normalizeProfile(name?: string | null): ProfileType {
  if (name === 'adventure') return 'adventurer';
  const match = profiles.find(p => p.name === name);
  return match ? match.name : DEFAULT_PROFILE;
}

export function getProfileConfig(name?: string | null): ProfileConfig {
  const normalized = normalizeProfile(name);
  return profiles.find(p => p.name === normalized)!;
}

const STORAGE_KEY = 'activeProfile';

/** Remembers the chosen profile for this browser tab, so it survives navigation and refreshes. */
export function saveActiveProfile(name: ProfileType): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, name);
  } catch {
    // Storage can be unavailable (e.g. some private-browsing modes); the site still works without it.
  }
}

export function getActiveProfile(): ProfileType | null {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    return stored ? normalizeProfile(stored) : null;
  } catch {
    return null;
  }
}
