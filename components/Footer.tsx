
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium">
            KANAK CHOUHAN
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            © {new Date().getFullYear()} Kanak Chouhan.
            All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
