import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQSection = () => {
  const faqs = [
    {
      question: "Что такое гео-продвижение?",
      answer: "Гео-продвижение — это комплекс мер по повышению видимости вашего бизнеса в локальном поиске. Мы оптимизируем карточки в Яндекс.Картах, Google Maps, 2ГИС и других сервисах, чтобы ваши клиенты легко вас находили."
    },
    {
      question: "За сколько времени виден результат?",
      answer: "Первые результаты видны уже через 1-2 недели. Значительный рост трафика и позиций происходит в течение первого месяца. Полный эффект достигается за 2-3 месяца работы."
    },
    {
      question: "Какие ниши вы продвигаете?",
      answer: "Мы работаем со всеми видами локального бизнеса: рестораны, салоны красоты, медицинские клиники, автосервисы, магазины, услуги и многое другое. Главное условие — наличие физического адреса."
    },
    {
      question: "Есть ли гарантии результата?",
      answer: "Да, мы гарантируем попадание в топ-10 локального поиска по основным запросам в течение 30 дней. Если результат не достигнут, возвращаем деньги или продолжаем работу бесплатно до получения результата."
    },
    {
      question: "Сколько стоят ваши услуги?",
      answer: "Стоимость зависит от конкурентности ниши и географии. Базовый пакет продвижения — от 15 000 рублей в месяц. Точную стоимость рассчитаем после анализа вашего бизнеса и конкурентов."
    },
    {
      question: "Нужно ли иметь сайт для гео-продвижения?",
      answer: "Сайт желателен, но не обязателен. Мы можем продвигать ваш бизнес через карточки в картах, социальные сети и другие площадки. При необходимости поможем создать простой лендинг."
    }
  ];

  return (
    <section className="py-20 bg-gradient-dark">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-16 animate-slide-up">
            <h2 className="text-3xl md:text-5xl font-bold">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Частые вопросы
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Ответы на самые популярные вопросы о гео-продвижении
            </p>
          </div>

          <div className="glass-card p-8 rounded-xl animate-scale-in">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="glass-card border border-glass-border rounded-lg"
                >
                  <AccordionTrigger className="px-6 py-4 text-left text-foreground hover:text-primary transition-colors">
                    <span className="font-semibold">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4 text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;