import { Phone, Mail, MessageCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
<<<<<<< HEAD
import MobileMenu from './MobileMenu';
import phoenixLogo from '@/assets/phoenix-logo.svg';
=======
import logoImage from '@/assets/logo.png';
import MobileMenu from './MobileMenu';
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9

const Header = () => {
  return (
    <header className="fixed top-0 w-full z-50 glass-card border-b border-glass-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
<<<<<<< HEAD
          {/* Project name - слева */}
          <div className="flex-1 flex justify-start">
            <h1 
              className="text-xl md:text-2xl font-bold"
              style={{ 
                color: '#b8956f',
                textShadow: '0 0 10px rgba(184, 149, 111, 0.3)'
              }}
            >
              Phenix-project
            </h1>
          </div>

          {/* Logo - по центру */}
          <div className="flex justify-center items-center">
            <img 
              src="https://a.imgfoto.host/2025/07/30/LOGO.png" 
              alt="Phoenix Logo" 
              className="h-16 md:h-20 w-auto animate-float"
              style={{ 
                filter: 'drop-shadow(0 0 15px #FFD700) drop-shadow(0 0 25px #FFA500)',
                maxWidth: '120px'
              }}
              onError={(e) => {
                console.error('Logo failed to load from external URL');
                // Fallback to local SVG if external fails
                e.currentTarget.src = phoenixLogo;
              }}
            />
          </div>

          {/* Contacts - справа, скрыты на мобильных */}
          <div className="flex-1 hidden md:flex items-center justify-end space-x-6">
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" style={{ color: '#7a6145' }} />
                <a 
                  href="tel:+79023845591" 
                  className="transition-colors"
                  style={{ color: '#d4c4b0' }}
=======
          {/* Logo - центрирован на мобильных */}
          <div className="flex-1 flex justify-center md:justify-start">
            <img 
              src={logoImage} 
              alt="Logo" 
              className="h-12 md:h-16 w-auto animate-float"
            />
          </div>

          {/* Contacts - скрыты на мобильных */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-primary" />
                <a 
                  href="tel:+79023845591" 
                  className="text-foreground hover:text-primary transition-colors"
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
                >
                  +7 902 384-55-91
                </a>
              </div>
              <div className="flex items-center space-x-2">
<<<<<<< HEAD
                <Mail className="w-4 h-4" style={{ color: '#7a6145' }} />
                <a 
                  href="mailto:XSchoolbiz@yandex.ru" 
                  className="transition-colors"
                  style={{ color: '#d4c4b0' }}
=======
                <Mail className="w-4 h-4 text-primary" />
                <a 
                  href="mailto:XSchoolbiz@yandex.ru" 
                  className="text-foreground hover:text-primary transition-colors"
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
                >
                  XSchoolbiz@yandex.ru
                </a>
              </div>
            </div>

            {/* Messengers */}
            <div className="flex items-center space-x-3">
              <Button
                size="sm"
                variant="outline"
<<<<<<< HEAD
                className="glass-card"
                style={{
                  borderColor: 'rgba(122, 97, 69, 0.3)',
                  color: '#b8956f'
                }}
=======
                className="glass-card border-primary/20 hover:border-primary hover:bg-primary/10 hover:shadow-glow"
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
                asChild
              >
                <a
                  href="https://wa.me/79023889482"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </Button>
              <Button
                size="sm"
                variant="outline"
<<<<<<< HEAD
                className="glass-card"
                style={{
                  borderColor: 'rgba(122, 97, 69, 0.3)',
                  color: '#b8956f'
                }}
=======
                className="glass-card border-primary/20 hover:border-primary hover:bg-primary/10 hover:shadow-glow"
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
                asChild
              >
                <a
                  href="https://t.me/+79023889482"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Telegram</span>
                </a>
              </Button>
            </div>
          </div>

          {/* Mobile menu */}
          <MobileMenu />
        </div>
      </div>
    </header>
  );
};

export default Header;