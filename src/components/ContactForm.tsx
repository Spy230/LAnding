import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Phone, User, MessageSquare, Send } from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    comment: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 1) return '+7 (';
    if (numbers.length <= 4) return `+7 (${numbers.slice(1)}`;
    if (numbers.length <= 7) return `+7 (${numbers.slice(1, 4)}) ${numbers.slice(4)}`;
    if (numbers.length <= 9) return `+7 (${numbers.slice(1, 4)}) ${numbers.slice(4, 7)}-${numbers.slice(7)}`;
    return `+7 (${numbers.slice(1, 4)}) ${numbers.slice(4, 7)}-${numbers.slice(7, 9)}-${numbers.slice(9, 11)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setFormData(prev => ({ ...prev, phone: formatted }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.phone.trim()) {
      toast({
        title: "Ошибка",
        description: "Пожалуйста, заполните обязательные поля",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    // Имитация отправки формы
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Спасибо!",
        description: "Мы свяжемся с вами в ближайшее время",
      });

      setFormData({ name: '', phone: '', comment: '' });
    } catch (error) {
      toast({
        title: "Ошибка",
        description: "Произошла ошибка при отправке. Попробуйте еще раз.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center space-y-4 mb-12 animate-slide-up">
            <h2 className="text-3xl md:text-5xl font-bold">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Получить консультацию
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Оставьте заявку и мы расскажем, как поднять ваш бизнес в топ геопоиска
            </p>
          </div>

          <div className="glass-card p-8 rounded-xl animate-scale-in">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name field */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground flex items-center space-x-2">
                  <User className="w-4 h-4 text-primary" />
                  <span>Ваше имя <span className="text-destructive">*</span></span>
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Введите ваше имя"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="glass-card border-glass-border focus:border-primary"
                  required
                />
              </div>

              {/* Phone field */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-foreground flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>Номер телефона <span className="text-destructive">*</span></span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+7 (___) ___-__-__"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  className="glass-card border-glass-border focus:border-primary"
                  required
                />
              </div>

              {/* Comment field */}
              <div className="space-y-2">
                <Label htmlFor="comment" className="text-foreground flex items-center space-x-2">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  <span>Комментарий</span>
                </Label>
                <Textarea
                  id="comment"
                  placeholder="Опишите ваш вопрос или цель"
                  value={formData.comment}
                  onChange={(e) => setFormData(prev => ({ ...prev, comment: e.target.value }))}
                  className="glass-card border-glass-border focus:border-primary min-h-[100px]"
                  rows={4}
                />
              </div>

              {/* Submit button */}
              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-primary hover:shadow-glow text-lg py-6"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Отправляем...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Send className="w-5 h-5" />
                    <span>Отправить заявку</span>
                  </div>
                )}
              </Button>
            </form>

            {/* Additional contact info */}
            <div className="mt-8 pt-8 border-t border-glass-border">
              <div className="text-center space-y-4">
                <p className="text-muted-foreground">Или свяжитесь с нами напрямую:</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    variant="outline"
                    className="glass-card border-primary/20 hover:border-primary hover:bg-primary/10"
                    asChild
                  >
                    <a href="https://wa.me/79023889482" target="_blank" rel="noopener noreferrer">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      WhatsApp
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    className="glass-card border-primary/20 hover:border-primary hover:bg-primary/10"
                    asChild
                  >
                    <a href="https://t.me/+79023889482" target="_blank" rel="noopener noreferrer">
                      <Send className="w-4 h-4 mr-2" />
                      Telegram
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;