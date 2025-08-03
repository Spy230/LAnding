import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Phone, Mail, MessageCircle, Send, Menu, X } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleContactClick = () => {
    setIsOpen(false);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCasesClick = () => {
    setIsOpen(false);
    document.getElementById('cases')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="md:hidden">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
<<<<<<< HEAD
          <Button 
            variant="outline" 
            size="sm" 
            className="glass-card"
            style={{ borderColor: 'rgba(122, 97, 69, 0.3)', color: '#b8956f' }}
          >
=======
          <Button variant="outline" size="sm" className="glass-card border-primary/20">
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
            <Menu className="w-4 h-4" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="glass-card border-glass-border">
          <SheetHeader>
            <SheetTitle className="text-foreground">Контакты</SheetTitle>
          </SheetHeader>
          
          <div className="space-y-6 mt-8">
            {/* Contact info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
<<<<<<< HEAD
                <Phone className="w-5 h-5" style={{ color: '#7a6145' }} />
                <a 
                  href="tel:+79023845591" 
                  className="transition-colors"
                  style={{ color: '#d4c4b0' }}
=======
                <Phone className="w-5 h-5 text-primary" />
                <a 
                  href="tel:+79023845591" 
                  className="text-foreground hover:text-primary transition-colors"
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
                >
                  +7 902 384-55-91
                </a>
              </div>
              <div className="flex items-center space-x-3">
<<<<<<< HEAD
                <Mail className="w-5 h-5" style={{ color: '#7a6145' }} />
                <a 
                  href="mailto:XSchoolbiz@yandex.ru" 
                  className="transition-colors text-sm"
                  style={{ color: '#d4c4b0' }}
=======
                <Mail className="w-5 h-5 text-primary" />
                <a 
                  href="mailto:XSchoolbiz@yandex.ru" 
                  className="text-foreground hover:text-primary transition-colors text-sm"
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
                >
                  XSchoolbiz@yandex.ru
                </a>
              </div>
            </div>

            {/* Messengers */}
            <div className="space-y-3">
              <Button
<<<<<<< HEAD
                className="w-full glass-card"
                variant="outline"
                style={{ borderColor: 'rgba(122, 97, 69, 0.3)', color: '#b8956f' }}
=======
                className="w-full glass-card border-primary/20 hover:border-primary hover:bg-primary/10"
                variant="outline"
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
                asChild
              >
                <a
                  href="https://wa.me/79023889482"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </Button>
              <Button
<<<<<<< HEAD
                className="w-full glass-card"
                variant="outline"
                style={{ borderColor: 'rgba(122, 97, 69, 0.3)', color: '#b8956f' }}
=======
                className="w-full glass-card border-primary/20 hover:border-primary hover:bg-primary/10"
                variant="outline"
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
                asChild
              >
                <a
                  href="https://t.me/+79023889482"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Telegram</span>
                </a>
              </Button>
            </div>

            {/* Navigation */}
            <div className="space-y-3 pt-6 border-t border-glass-border">
              <Button
                variant="ghost"
                className="w-full text-left justify-start"
                onClick={handleCasesClick}
              >
                Кейсы
              </Button>
              <Button
                variant="ghost"
                className="w-full text-left justify-start"
                onClick={handleContactClick}
              >
                Контакты
              </Button>
            </div>

            {/* CTA */}
            <Button
<<<<<<< HEAD
              className="w-full text-white font-semibold"
              style={{
                background: 'linear-gradient(135deg, #6b5439, #7a6145)',
                boxShadow: '0 0 30px rgba(122, 97, 69, 0.4)'
              }}
=======
              className="w-full bg-gradient-primary hover:shadow-glow"
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
              onClick={handleContactClick}
            >
              Оставить заявку
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileMenu;