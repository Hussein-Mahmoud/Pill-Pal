## Packages
date-fns | Date manipulation and formatting
framer-motion | For smooth page transitions and micro-interactions
zustand | Local state management for offline functionality
clsx | Utility for constructing className strings conditionally
tailwind-merge | Utility for merging Tailwind CSS classes

## Notes
Tailwind Config - extend fontFamily:
fontFamily: {
  display: ["var(--font-display)"],
  body: ["var(--font-body)"],
}
The app simulates offline behavior using local storage via Zustand, bypassing backend API calls for core features as requested.
