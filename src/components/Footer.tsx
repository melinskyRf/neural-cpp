import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin, Terminal } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative py-16 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Terminal className="w-6 h-6 text-neon-green" />
              <span className="text-xl font-bold text-foreground">NeuralC++</span>
            </div>
            <p className="text-muted-foreground max-w-sm mb-6">
              IA de última geração para desenvolvimento C++. 
              Escreva código mais rápido, mais seguro e mais eficiente.
            </p>
            <div className="flex gap-4">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-card border border-white/10 flex items-center justify-center text-muted-foreground hover:text-neon-green hover:border-neon-green/30 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Produto</h4>
            <ul className="space-y-3 text-sm">
              {['Recursos', 'Preços', 'Documentação', 'Changelog'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Empresa</h4>
            <ul className="space-y-3 text-sm">
              {['Sobre', 'Blog', 'Carreiras', 'Contato'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 NeuralC++. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Termos</a>
            <a href="#" className="hover:text-foreground transition-colors">Privacidade</a>
            <a href="#" className="hover:text-foreground transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
