import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Terminal, Menu } from 'lucide-react';
import GlowButton from './GlowButton';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const Navbar = () => {
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(0,0,0,0)", "rgba(0,0,0,0.9)"]
  );

  const navItems = [
    { label: 'Recursos', href: '#recursos' },
    { label: 'Documentação', href: '#docs' },
    { label: 'Preços', href: '#precos' },
    { label: 'Blog', href: '#blog' },
  ];

  return (
    <motion.nav
      style={{ backgroundColor }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-white/5"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Tooltip>
            <TooltipTrigger asChild>
              <motion.a
                href="#"
                className="flex items-center gap-2"
                whileHover={{ scale: 1.02 }}
              >
                <Terminal className="w-6 h-6 text-neon-green" />
                <span className="text-xl font-bold text-foreground">NeuralC++</span>
              </motion.a>
            </TooltipTrigger>
            <TooltipContent>
              <p>Voltar ao início</p>
            </TooltipContent>
          </Tooltip>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Tooltip key={item.label}>
                <TooltipTrigger asChild>
                  <motion.a
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    whileHover={{ y: -2 }}
                  >
                    {item.label}
                  </motion.a>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Ir para {item.label}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/studio"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Entrar
            </Link>
            <Link to="/studio">
              <GlowButton variant="primary">
                Começar Grátis
              </GlowButton>
            </Link>
          </div>

          {/* Mobile menu - Sheet */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-foreground">
                <Menu className="w-6 h-6" />
                <span className="sr-only">Abrir menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-background border-l border-white/10">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 text-foreground">
                  <Terminal className="w-5 h-5 text-neon-green" />
                  NeuralC++
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-4 mt-8">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-lg text-muted-foreground hover:text-neon-green transition-colors py-2 border-b border-white/5"
                  >
                    {item.label}
                  </a>
                ))}
                <hr className="border-white/10 my-4" />
                <Link to="/studio" className="text-lg text-muted-foreground py-2">Entrar</Link>
                <Link to="/studio">
                  <GlowButton variant="primary" className="w-full mt-2">
                    Começar Grátis
                  </GlowButton>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
