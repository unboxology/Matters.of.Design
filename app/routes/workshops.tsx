import { createFileRoute } from '@tanstack/react-router';
import { WorkshopsPage } from '../components/matters/Matters';
export const Route = createFileRoute('/{-$locale}/workshops')({ component: WorkshopsPage });
