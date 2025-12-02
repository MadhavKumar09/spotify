'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Library, Search, Sparkles } from 'lucide-react';
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

const links = [
  { name: 'Home', href: '/dashboard', icon: Home },
  { name: 'Search', href: '/dashboard/search', icon: Search },
  { name: 'Recommendations', href: '/dashboard/recommendations', icon: Sparkles, 'data-ai-hint': 'recommendations button' },
  { name: 'Library', href: '/dashboard/library', icon: Library },
];

export default function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarGroup>
      <SidebarMenu>
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <SidebarMenuItem key={link.name}>
              <SidebarMenuButton asChild isActive={isActive} variant="default" size="default" tooltip={link.name}>
                <Link href={link.href}>
                  <link.icon />
                  <span>{link.name}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
