function DashboardLayout({
  sidebar,
  main,
  footer
}) {
  return (
    <div>

      <aside>
        {sidebar}
      </aside>

      <main>
        {main}
      </main>

      <footer>
        {footer}
      </footer>

    </div>
  );
}

export default DashboardLayout;