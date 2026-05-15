export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-orange-50 px-4 py-12">
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}
