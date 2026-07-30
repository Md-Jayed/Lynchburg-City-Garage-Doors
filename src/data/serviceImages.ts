// Central mapping of all services to professional, realistic, high-quality images.
// These are shared consistently between the home page cards and the individual service detail pages.

export const serviceImages: Record<string, string> = {
  'garage-door-repair': '/src/assets/images/garage-door-repair.webp',
  'garage-door-spring-repair': '/src/assets/images/garage-door-spring-repair.webp', // Technical steel spring/mechanic
  'garage-door-opener-repair': '/src/assets/images/garage-door-opener-repair.webp', // Electronic motor circuit repair
  'garage-door-opener-installation': '/src/assets/images/garage-door-opener-installation.webp', // Technical maintenance worker installing/tuning
  'garage-door-installation': '/src/assets/images/garage-door-installation.webp', // Beautiful residential modern garage doors
  'emergency-garage-door-repair': '/src/assets/images/emergency-garage-door-repair.webp', // Nighttime glowing garage
};

// Default high-quality fallback image (technician on site)
export const DEFAULT_SERVICE_IMAGE = '/assets/images/garage-door-repair.png';

export function getServiceImage(serviceId: string): string {
  return serviceImages[serviceId] || DEFAULT_SERVICE_IMAGE;
}
