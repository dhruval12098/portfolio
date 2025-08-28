"use client";
import PillNav from "@/components/reactbits/PillNav/PillNav";

interface NavWrapperProps {
  navItems: { label: string; href: string }[];
  activeHref: string;
}

export default function NavWrapper({ navItems, activeHref }: NavWrapperProps) {
  return (
    <div className="sticky top-0 z-50 bg-white">
      <PillNav
        logo="/logo.svg"
        logoAlt="My Logo"
        items={navItems}
        activeHref={activeHref}
        baseColor="#9400EA"
        pillColor="#fff"
        hoveredPillTextColor="#fff"
      />
    </div>
  );
}