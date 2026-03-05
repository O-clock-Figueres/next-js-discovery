export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <section>
      <header>Gestion du site</header>
      {children}
    </section>
  )
}
