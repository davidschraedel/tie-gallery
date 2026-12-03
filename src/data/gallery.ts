import type { ImageMetadata } from 'astro';
import tieLook4 from '../assets/tie-look-4.png';

export interface GallerySlide {
  src: string | ImageMetadata;
  alt: string;
}

export const gallerySlides: GallerySlide[] = [
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDJW70wylc97-m7diPAISs-Bo-6FvOcSdk5TJfByefr0-8_L38LC7mX89WkFkYCmEG1Tf1S0C4IZz3s1jcjJVmg6_QxR0xZQRTDA3vSx3aLlYO_nhE7sbOrxywoNWmObF4YK9zgUD8cowI6cPiVKRozmEgDJoWi7MSbsgFLI6t41OHWkTTYAFc7t6bqlrUAit_hJXf1zkeo_gB9j4WVYu5Jnlk3575OUWeGjKV_x5pubQh9mhBGU0xs',
    alt: 'Model in an oatmeal linen overshirt and off-white cotton trousers wearing a soft sage green raw silk tie in a minimal white studio',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDerUOxkn3KXTudR06uB5lYTiIprXVnnl5jOkRQfuBBuEXxQzbLRfNHU8Q44w4oEWTLNNUlOu29Wx3yNVObidYJ4TariDHap9zH6tWfEm5M4kBzLANN0DEKJzUtrP-jYPNamAUyRR0mPOIWqCaQvdbA6lEhbzl0f3lav5dbIKqarcco7o3RXhnnU3Ps8R5f00va3kNhhdLDURaXaS-41Fd1u9tNWhpTO4-FVPoaWYKk6FVipo8eQ54',
    alt: 'Model in a warm beige cotton-linen blazer and cream shirt wearing a muted moss green silk tie in a minimal white studio',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAkHVvc1pInQAS-tUYVJiZrUvMlqrYFq4aosUQYB8WF71DqEDHWWKArGLXwDavTA23N0z5qLBf7-4tcjTwhbFWapkscDhAThfEtYLTjWy3S3fcGVFMcyERoNbOtn5JtBQVRigSekbUgAPvnzxojUuWD2LGLVu-8JyykfwGJ_pDH-GblW01mRIl53N9lxHWp0i7u_PTGvYzkjuZ9neZQbELQi7gtZ-8WEflUKV3zypJqx7XFnZ5zezC7',
    alt: 'Model in an olive-sage jacket and off-white shirt wearing a warm sand-beige knit silk tie in a minimal white studio',
  },
  {
    src: tieLook4,
    alt: 'Model wearing a tie in a minimal white studio setup',
  },
];

