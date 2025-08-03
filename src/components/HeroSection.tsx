import { Button } from '@/components/ui/button';
import { ArrowDown, TrendingUp, MapPin, Users } from 'lucide-react';

const HeroSection = () => {
  const stats = [
    { icon: TrendingUp, value: '300%', label: 'Рост трафика' },
    { icon: MapPin, value: '500+', label: 'Городов' },
    { icon: Users, value: '1000+', label: 'Клиентов' },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-8 animate-slide-up">
          {/* Main heading */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold">
<<<<<<< HEAD
              <span 
                className="bg-clip-text text-transparent"
                style={{
                  background: 'linear-gradient(135deg, #7a6145, #9c7a5a, #b8956f)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text'
                }}
              >
=======
              <span className="bg-gradient-primary bg-clip-text text-transparent">
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
                Гео-продвижение
              </span>
              <br />
              <span className="text-foreground">для вашего бизнеса</span>
            </h1>
<<<<<<< HEAD
            <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed"
               style={{ color: '#a08670' }}>
=======
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
              Поднимем ваш бизнес в топ локального поиска. 
              Больше клиентов из вашего города уже через 2 недели
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
<<<<<<< HEAD
              className="text-lg px-8 py-6 animate-scale-in text-white font-semibold"
              style={{
                background: 'linear-gradient(135deg, #6b5439, #7a6145)',
                boxShadow: '0 0 30px rgba(122, 97, 69, 0.4)'
              }}
=======
              className="bg-gradient-primary hover:shadow-glow text-lg px-8 py-6 animate-scale-in"
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Получить консультацию
            </Button>
            <Button
              size="lg"
              variant="outline"
<<<<<<< HEAD
              className="glass-card text-lg px-8 py-6"
              style={{
                borderColor: 'rgba(122, 97, 69, 0.3)',
                color: '#b8956f'
              }}
=======
              className="glass-card border-primary/20 hover:border-primary hover:bg-primary/10 text-lg px-8 py-6"
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
              onClick={() => document.getElementById('cases')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Смотреть кейсы
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto mt-16">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="glass-card p-6 rounded-lg text-center animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
<<<<<<< HEAD
                <stat.icon className="w-8 h-8 mx-auto mb-3" style={{ color: '#7a6145' }} />
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm" style={{ color: '#a08670' }}>{stat.label}</div>
=======
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
              </div>
            ))}
          </div>

          {/* Scroll indicator */}
          <div className="flex justify-center mt-16">
            <button
              onClick={() => document.getElementById('cases')?.scrollIntoView({ behavior: 'smooth' })}
<<<<<<< HEAD
              className="animate-bounce transition-colors"
              style={{ color: '#7a6145' }}
=======
              className="animate-bounce text-primary hover:text-primary-glow transition-colors"
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
            >
              <ArrowDown className="w-8 h-8" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;