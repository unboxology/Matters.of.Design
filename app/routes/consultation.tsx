import { createFileRoute } from '@tanstack/react-router';
import { ConsultationPage } from '../components/matters/Matters';
export const Route = createFileRoute('/{-$locale}/consultation')({ component: ConsultationPage });
