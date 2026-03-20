export function Footer() {
  return (
    <footer className="bg-foreground py-8 text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 text-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
              <span className="text-xl font-bold text-primary-foreground">B</span>
            </div>
            <span className="text-xl font-bold">Burger Cắn 1 Phát</span>
          </div>

          {/* Slogan */}
          <p className="text-lg font-medium text-background/80">
            Cắn một phát - Ngon hết ý!
          </p>

          {/* Copyright */}
          <p className="text-sm text-background/60">
            © {new Date().getFullYear()} Burger Cắn 1 Phát. Toàn bộ bản quyền được bảo lưu.
          </p>
        </div>
      </div>
    </footer>
  )
}
