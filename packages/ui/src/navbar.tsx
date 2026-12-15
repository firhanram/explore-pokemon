export type NavbarZone = "pokemon" | "berries";

const items: { zone: NavbarZone; label: string; href: string }[] = [
  { zone: "pokemon", label: "Pokémon", href: "/" },
  { zone: "berries", label: "Berries", href: "/berries" },
];

interface NavbarProps {
  active: NavbarZone;
}

export const Navbar = ({ active }: NavbarProps) => {
  return (
    <header className="flex h-16 w-full items-center justify-center border-border border-b bg-bg px-4 sm:px-16">
      <nav aria-label="Main">
        {/* Plain <a>, not next/link: each entry is a different zone. */}
        <ul className="flex gap-1 rounded-full bg-surface p-1">
          {items.map(({ zone, label, href }) => {
            const isActive = zone === active;
            return (
              <li key={zone}>
                <a
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "block rounded-full border border-border bg-bg px-5 py-2 font-semibold text-sm text-text-primary"
                      : "block rounded-full border border-transparent px-5 py-2 font-medium text-sm text-text-secondary transition-colors hover:text-text-primary"
                  }
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};
