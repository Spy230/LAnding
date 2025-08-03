
import AnimatedBackground from '@/components/AnimatedBackground';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CasesSection from '@/components/CasesSection';
import ContactForm from '@/components/ContactForm';
import FAQSection from '@/components/FAQSection';

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Animated background */}
      <AnimatedBackground />
      
      {/* Header */}
      <Header />
      
      {/* Main content */}
      <main>
        <HeroSection />
        <CasesSection />
        <ContactForm />
        <FAQSection />
      </main>
      
      {/* Footer with additional contact info */}
      <footer className="py-8 glass-card border-t border-glass-border">
        <div className="container mx-auto px-6">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2024 Гео-продвижение. Все права защищены.</p>
            <div className="flex justify-center space-x-4 mt-4">
              <a href="tel:+79023845591" className="hover:text-primary transition-colors">
                +7 902 384-55-91
              </a>
              <span>•</span>
              <a href="mailto:XSchoolbiz@yandex.ru" className="hover:text-primary transition-colors">
                XSchoolbiz@yandex.ru
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
