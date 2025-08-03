import { TrendingUp, Clock, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CasesSection = () => {
  const cases = [
    {
      icon: TrendingUp,
      title: "Подняли трафик в 3 раза за 2 недели",
      description: "Ресторан в центре города увеличил количество посетителей на 300% благодаря грамотному гео-продвижению и оптимизации карточек в картах.",
      metrics: [
        { label: "Рост трафика", value: "+300%" },
        { label: "Новые клиенты", value: "+150 в месяц" },
        { label: "Время до результата", value: "14 дней" }
      ]
    },
    {
      icon: Clock,
      title: "Вывели в топ-3 за месяц",
      description: "Салон красоты с нуля поднялся в топ-3 локального поиска, обогнав конкурентов с многолетней историей в интернете.",
      metrics: [
        { label: "Позиция в поиске", value: "Топ-3" },
        { label: "Охват аудитории", value: "+500%" },
        { label: "Запись клиентов", value: "+80%" }
      ]
    },
    {
      icon: Target,
      title: "Запустили франшизу в новом городе",
      description: "Федеральная сеть быстро закрепилась в новом регионе, заняв лидирующие позиции по всем ключевым запросам за первый месяц работы.",
      metrics: [
        { label: "Покрытие города", value: "100%" },
        { label: "Конверсия звонков", value: "+400%" },
        { label: "ROI кампании", value: "350%" }
      ]
    }
  ];

  return (
    <section id="cases" className="py-20 bg-gradient-dark">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4 mb-16 animate-slide-up">
          <h2 className="text-3xl md:text-5xl font-bold">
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
              Реальные результаты
            </span>
            <br />
            <span className="text-foreground">наших клиентов</span>
          </h2>
<<<<<<< HEAD
          <p className="text-xl max-w-2xl mx-auto" style={{ color: '#a08670' }}>
=======
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
            Каждый проект — это история успеха и конкретные цифры роста
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {cases.map((caseItem, index) => (
            <div
              key={index}
              className="glass-card p-8 rounded-xl hover:shadow-glow transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Icon */}
              <div className="flex justify-center mb-6">
<<<<<<< HEAD
                <div 
                  className="p-4 rounded-xl"
                  style={{ background: 'linear-gradient(135deg, #6b5439, #7a6145)' }}
                >
=======
                <div className="p-4 bg-gradient-primary rounded-xl">
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
                  <caseItem.icon className="w-8 h-8 text-white" />
                </div>
              </div>

              {/* Title and description */}
              <div className="text-center space-y-4 mb-8">
                <h3 className="text-xl font-bold text-foreground">
                  {caseItem.title}
                </h3>
<<<<<<< HEAD
                <p className="leading-relaxed" style={{ color: '#a08670' }}>
=======
                <p className="text-muted-foreground leading-relaxed">
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
                  {caseItem.description}
                </p>
              </div>

              {/* Metrics */}
              <div className="space-y-4">
                {caseItem.metrics.map((metric, metricIndex) => (
                  <div key={metricIndex} className="flex justify-between items-center">
<<<<<<< HEAD
                    <span className="text-sm" style={{ color: '#a08670' }}>{metric.label}:</span>
                    <span className="font-bold" style={{ color: '#7a6145' }}>{metric.value}</span>
=======
                    <span className="text-sm text-muted-foreground">{metric.label}:</span>
                    <span className="font-bold text-primary">{metric.value}</span>
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center space-y-6 animate-slide-up">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground">
            Хочешь так же?
          </h3>
<<<<<<< HEAD
          <p className="text-xl max-w-2xl mx-auto" style={{ color: '#a08670' }}>
=======
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
            Оставь заявку — и мы запустим твой бизнес на топ в геопоиске
          </p>
          <Button
            size="lg"
<<<<<<< HEAD
            className="text-lg px-8 py-6 text-white font-semibold"
            style={{
              background: 'linear-gradient(135deg, #6b5439, #7a6145)',
              boxShadow: '0 0 30px rgba(122, 97, 69, 0.4)'
            }}
=======
            className="bg-gradient-primary hover:shadow-glow text-lg px-8 py-6"
>>>>>>> 971037188fedc946b9efa6130b194708c72167e9
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Получить результат
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CasesSection;