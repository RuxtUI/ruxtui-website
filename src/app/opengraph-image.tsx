import { appName, licenseName, tagline } from '@/lib/site';
import { socialImage, socialImageSize } from '@/lib/social-image';

export const alt = `${appName}: ${tagline}`;
export const size = socialImageSize;
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return socialImage({
    title: 'Native UI components for Rust and GPUI',
    description: `In the style of shadcn/ui. Open source, under the ${licenseName}.`,
  });
}
