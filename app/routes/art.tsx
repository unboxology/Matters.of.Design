import { createFileRoute } from '@tanstack/react-router';
import { ArtPage } from '../components/matters/Matters';
export const Route = createFileRoute('/{-$locale}/art')({ component: ArtPage });
