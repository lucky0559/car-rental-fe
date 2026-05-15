import { Header } from '@/components/layout/Header';
import { AuthGuard } from '@/components/layout/AuthGuard';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <Header />
      <main className="mx-auto max-w-6xl px-4 pt-28 pb-16">{children}</main>
    </AuthGuard>
  );
}
