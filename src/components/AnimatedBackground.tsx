
import backgroundImage from '@/assets/main-background.png';

const AnimatedBackground = () => {
  return (
    <div className="particles-background">
      {/* Статическое изображение фона */}
<<<<<<< HEAD
      <div
=======
      <div 
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
        }}
      />
<<<<<<< HEAD

      {/* Анимированный слой свечения с коричневыми оттенками */}
      <div
        className="absolute inset-0 animate-glow"
        style={{
          background: 'linear-gradient(135deg, rgba(57, 46, 32, 0.15) 0%, transparent 50%, rgba(70, 56, 40, 0.1) 100%)',
          animationDuration: '6s'
        }}
      />

      {/* Плавающие частицы с коричневыми оттенками */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Крупные частицы */}
        <div
          className="absolute top-1/4 left-1/4 w-3 h-3 rounded-full animate-float opacity-60"
          style={{
            backgroundColor: '#4a3a2a',
            boxShadow: '0 0 20px rgba(74, 58, 42, 0.5)',
            animationDelay: '0s',
            animationDuration: '8s'
          }}
        />
        <div
          className="absolute top-1/3 right-1/4 w-2 h-2 rounded-full animate-float opacity-70"
          style={{
            backgroundColor: '#5c4832',
            boxShadow: '0 0 15px rgba(92, 72, 50, 0.6)',
            animationDelay: '2s',
            animationDuration: '6s'
          }}
        />
        <div
          className="absolute bottom-1/4 left-1/3 w-4 h-4 rounded-full animate-float opacity-50"
          style={{
            backgroundColor: '#392e20',
            boxShadow: '0 0 25px rgba(57, 46, 32, 0.4)',
            animationDelay: '4s',
            animationDuration: '10s'
          }}
        />
        <div
          className="absolute top-2/3 right-1/3 w-2.5 h-2.5 rounded-full animate-float opacity-65"
          style={{
            backgroundColor: '#6b5439',
            boxShadow: '0 0 18px rgba(107, 84, 57, 0.5)',
            animationDelay: '1s',
            animationDuration: '7s'
          }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-3 h-3 rounded-full animate-float opacity-55"
          style={{
            backgroundColor: '#4f3e2b',
            boxShadow: '0 0 22px rgba(79, 62, 43, 0.4)',
            animationDelay: '3s',
            animationDuration: '9s'
          }}
        />

        {/* Дополнительные мелкие частицы */}
        <div
          className="absolute top-1/2 left-1/6 w-1.5 h-1.5 rounded-full animate-float opacity-80"
          style={{
            backgroundColor: '#7a6145',
            boxShadow: '0 0 12px rgba(122, 97, 69, 0.6)',
            animationDelay: '5s',
            animationDuration: '5s'
          }}
        />
        <div
          className="absolute bottom-1/2 right-1/6 w-1 h-1 rounded-full animate-float opacity-75"
          style={{
            backgroundColor: '#5a4530',
            boxShadow: '0 0 10px rgba(90, 69, 48, 0.7)',
            animationDelay: '6s',
            animationDuration: '4s'
          }}
        />
      </div>

      {/* Пульсирующее коричневое свечение по краям */}
      <div
        className="absolute inset-0 animate-pulse"
        style={{
          background: 'radial-gradient(circle at center, transparent 40%, rgba(57, 46, 32, 0.08) 70%, rgba(70, 56, 40, 0.15) 100%)',
          animationDuration: '4s'
        }}
      />

      {/* Дополнительный слой с движущимися волнами */}
      <div
        className="absolute inset-0 animate-wave"
        style={{
          background: 'linear-gradient(45deg, transparent 30%, rgba(92, 72, 50, 0.05) 50%, transparent 70%)',
          animationDuration: '12s'
        }}
      />
=======
      
      {/* Анимированный слой свечения */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 animate-glow" />
      
      {/* Плавающие частицы света */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Частицы разных размеров */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/30 rounded-full animate-float" 
             style={{ animationDelay: '0s', animationDuration: '8s' }} />
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-primary-glow/40 rounded-full animate-float" 
             style={{ animationDelay: '2s', animationDuration: '6s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-accent/20 rounded-full animate-float" 
             style={{ animationDelay: '4s', animationDuration: '10s' }} />
        <div className="absolute top-2/3 right-1/3 w-1.5 h-1.5 bg-primary/25 rounded-full animate-float" 
             style={{ animationDelay: '1s', animationDuration: '7s' }} />
        <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-primary-glow/30 rounded-full animate-float" 
             style={{ animationDelay: '3s', animationDuration: '9s' }} />
      </div>
      
      {/* Пульсирующее свечение по краям */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-primary/10 animate-pulse" 
           style={{ animationDuration: '4s' }} />
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
    </div>
  );
};

export default AnimatedBackground;
