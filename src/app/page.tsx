import { RegistrationForm } from "@/components/registration-form";
import { SizeTable } from "@/components/size-table";
import Gallery from "@/components/gallery";

const hoodieSizes = [
  { size: "S", width: "510", length: "670" },
  { size: "M", width: "540", length: "690" },
  { size: "L", width: "570", length: "710" },
  { size: "XL", width: "600", length: "730" },
];

const tshirtSizes = [
  { size: "S", width: "490", length: "680" },
  { size: "M", width: "520", length: "700" },
  { size: "L", width: "550", length: "720" },
];

export default function HomePage() {
  return (
    <div className="bg-[var(--charcoal-black)] text-white min-h-screen flex flex-col">
      <nav className="border-b border-[var(--border-color)] bg-[#050408]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-[var(--electric-blue)] flex items-center justify-center rounded-sm shadow-[0_0_15px_rgba(123,54,255,0.4)]">
              <span className="material-symbols-outlined text-white text-[20px]">
                deployed_code
              </span>
            </div>
            <span className="font-mono font-bold tracking-tight text-xs uppercase text-white">
              Corp.Data_System
            </span>
          </div>
          <div className="hidden md:flex gap-8 text-xs font-mono font-bold uppercase tracking-widest text-[var(--text-secondary)]">
            <a className="hover:text-white transition-colors" href="#program">
              Программа
            </a>
            <a className="hover:text-white transition-colors" href="#support">
              Поддержка
            </a>
            <a
              className="text-[var(--electric-blue)] hover:brightness-110 transition-colors"
              href="#registration"
            >
              Welcome Box
            </a>
          </div>
        </div>
      </nav>

      <header className="data-block py-24 md:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16 relative z-10">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 border border-[#23A852] text-[#23A852] text-[10px] font-mono font-bold px-3 py-1 mb-8 uppercase tracking-widest rounded-full bg-[rgba(35,168,82,0.05)] shadow-[0_0_15px_rgba(35,168,82,0.2)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#23A852] animate-pulse shadow-[0_0_8px_rgba(35,168,82,0.8)]"></span>
              интеграция пройдена успешно
            </div>
            <h1 className="text-5xl md:text-7xl font-bold uppercase leading-tight mb-6 tracking-tight">
              Добро пожаловать <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#ccc] to-[#888]">
                в команду!
              </span>
            </h1>
            <p className="text-lg text-[var(--text-secondary)] max-w-xl mb-10 leading-relaxed font-light">
              Система регистрации Welcome Box. Доступ к заказу корпоративного
              мерча открывается после успешного прохождения периода адаптации.
            </p>
            <div className="flex gap-4">
              <a
                className="bg-[var(--electric-blue)] text-white px-8 py-4 text-sm font-mono font-bold uppercase tracking-wider hover:bg-[var(--electric-blue-hover)] transition-all rounded-sm shadow-[0_4px_20px_rgba(123,54,255,0.3)] hover:shadow-[0_4px_25px_rgba(123,54,255,0.5)] hover:-translate-y-0.5"
                href="#registration"
              >
                Заполнить форму
              </a>
            </div>
          </div>
          <div className="w-full md:w-1/3 max-w-sm relative">
             {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-[var(--electric-blue)] opacity-50"></div>
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-[var(--electric-blue)] opacity-50"></div>
            
            <div className="aspect-[4/5] bg-[#0F0E14] border border-[#2D2833] overflow-hidden relative group rounded-sm shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-[#050408]/90 to-transparent z-10"></div>
              <img
                alt="Branded Welcome Box"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-80 group-hover:opacity-100"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIV2BladzALNPN6vXG0J7MZkYmk_xnsAG37vB0ZucV6Cn8x5pGnqwz8cBudkvzIdjmf4lgyNaCm2WIZ0bd_9K5ilfaBeiBMG1DTIugwonabvO-RxoxhvERaCY8iq0YTB0J5Knhtc9RhtIAetjwrDWzOZ8CuJaqjkGnZ2pRP_c-nA5A1sYU1vI0vhN7ld-ZJyQHCG1HlAnOiCF5p5P5ONi2jzdtEssq5hnGquYHoetTZ6p9-K18xRw7NP7G1Z_buNnyTEyPHaE_gChA"
              />
              <div className="absolute bottom-6 left-6 z-20">
                <p className="text-sm font-bold font-mono uppercase tracking-widest text-white mb-1">
                  Welcome Kit v2.4
                </p>
                <p className="text-[10px] text-[var(--text-secondary)] font-mono uppercase">
                  Standard Issue / Internal
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#050408] to-transparent pointer-events-none -z-0 opacity-50"></div>
      </header>

      <section className="data-block bg-[#08070C] relative" id="program">
        {/* Tech background elements */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#1A1820] to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#1A1820] to-transparent"></div>

        <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-6 p-8 border border-[#1A1820] bg-[#050408] hover:border-[var(--electric-blue)] transition-all duration-300 group relative overflow-hidden rounded-sm hover:shadow-[0_0_30px_rgba(123,54,255,0.1)] hover:-translate-y-1">
            <div className="absolute top-0 left-0 w-full h-1 bg-[var(--electric-blue)] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
            
            <div className="w-14 h-14 bg-[#0F0E14] flex items-center justify-center rounded-sm group-hover:bg-[var(--electric-blue)] transition-colors duration-300">
              <span className="material-symbols-outlined text-[var(--electric-blue)] text-3xl group-hover:text-white transition-colors">
                verified
              </span>
            </div>
            <div>
              <h3 className="text-base font-bold font-mono uppercase mb-3 text-white group-hover:text-[var(--electric-blue)] transition-colors">
                Проверка статуса
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Программа доступна для штатных сотрудников сразу после окончания
                испытательного срока.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-6 p-8 border border-[#1A1820] bg-[#050408] hover:border-[var(--electric-blue)] transition-all duration-300 group relative overflow-hidden rounded-sm hover:shadow-[0_0_30px_rgba(123,54,255,0.1)] hover:-translate-y-1">
             <div className="absolute top-0 left-0 w-full h-1 bg-[var(--electric-blue)] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 delay-75"></div>

            <div className="w-14 h-14 bg-[#0F0E14] flex items-center justify-center rounded-sm group-hover:bg-[var(--electric-blue)] transition-colors duration-300">
              <span className="material-symbols-outlined text-[var(--electric-blue)] text-3xl group-hover:text-white transition-colors">
                edit_note
              </span>
            </div>
            <div>
              <h3 className="text-base font-bold font-mono uppercase mb-3 text-white group-hover:text-[var(--electric-blue)] transition-colors">
                Заполнение формы
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Выберите подходящие размеры одежды и укажите удобный адрес для
                доставки в ваш регион.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-6 p-8 border border-[#1A1820] bg-[#050408] hover:border-[var(--electric-blue)] transition-all duration-300 group relative overflow-hidden rounded-sm hover:shadow-[0_0_30px_rgba(123,54,255,0.1)] hover:-translate-y-1">
             <div className="absolute top-0 left-0 w-full h-1 bg-[var(--electric-blue)] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 delay-150"></div>

            <div className="w-14 h-14 bg-[#0F0E14] flex items-center justify-center rounded-sm group-hover:bg-[var(--electric-blue)] transition-colors duration-300">
              <span className="material-symbols-outlined text-[var(--electric-blue)] text-3xl group-hover:text-white transition-colors">
                local_shipping
              </span>
            </div>
            <div>
              <h3 className="text-base font-bold font-mono uppercase mb-3 text-white group-hover:text-[var(--electric-blue)] transition-colors">
                Получение
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Доставка осуществляется курьерской службой в течение 5-7 рабочих
                дней после подтверждения.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="data-block py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 border-l-4 border-[var(--electric-blue)] pl-6">
            <div>
              <h2 className="text-2xl font-bold uppercase tracking-wider mb-2">
                Состав набора
              </h2>
              <p className="text-xs text-[var(--text-secondary)] uppercase tracking-widest">
                Kit Specifications & Inventory
              </p>
            </div>
            <div className="text-xs font-bold text-[var(--text-tertiary)] uppercase tracking-widest mt-4 md:mt-0">
              Standard Issue v2.4
            </div>
          </div>
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 md:grid md:grid-cols-2 lg:grid-cols-4 pb-4 md:pb-0 [&::-webkit-scrollbar]:hidden">
            {[
              {
                icon: "checkroom",
                title: "Оверсайз худи",
                subtitle: "Cotton / 320g",
                image: "https://replicate.delivery/czjl/CVmgWHwwhy6BLJdyLCLCyfbuNky1pertWxvfjYC6IQdx2FLsA/out-0.webp",
              },
              {
                icon: "apparel",
                title: "Базовая футболка",
                subtitle: "Organic Cotton",
              },
              {
                icon: "battery_charging_full",
                title: "Power Bank",
                subtitle: "10 000 mAh / QC 3.0",
              },
              {
                icon: "backpack",
                title: "Рюкзак-роллтоп",
                subtitle: 'Waterproof / 15.6"',
              },
            ].map((item) => (
              <div
                className="min-w-[80%] md:min-w-0 snap-center bg-[#050408] p-6 border border-[#1A1820] hover:border-[#2D2833] transition-colors group"
                key={item.title}
              >
                <div className="aspect-square bg-[#0F0E14] mb-4 flex items-center justify-center rounded-sm group-hover:bg-[#15141A] transition-colors overflow-hidden relative">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                  ) : (
                    <span className="material-symbols-outlined text-5xl text-[var(--text-secondary)] group-hover:text-white transition-colors">
                      {item.icon}
                    </span>
                  )}
                </div>
                <h4 className="text-sm font-bold uppercase text-white mb-1">
                  {item.title}
                </h4>
                <p className="text-xs text-[var(--text-secondary)] uppercase">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Gallery />

      <section className="data-block bg-[#020203] relative" id="registration">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--electric-blue)] to-transparent opacity-30"></div>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-6 border-r-0 lg:border-r border-[#1A1820] pr-0 lg:pr-16">
              <h2 className="text-xl font-bold uppercase tracking-widest mb-8 text-[var(--electric-blue)] flex items-center gap-3">
                <span className="w-8 h-px bg-[var(--electric-blue)]"></span>
                Регистрация заказа
              </h2>
              <RegistrationForm />
            </div>
            <div className="lg:col-span-6 space-y-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-[var(--electric-blue)] text-2xl">
                  straighten
                </span>
                <h3 className="text-sm font-bold uppercase tracking-[0.2em]">
                  Таблица размеров (мм)
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-8">
                <SizeTable 
                  title="Худи (Oversize)" 
                  rows={hoodieSizes} 
                  imageSrc="/size/hoodie-v2.jpg"
                />
                <SizeTable 
                  title="Футболка (Regular)" 
                  rows={tshirtSizes} 
                  imageSrc="/size/tshirt-v2.jpg"
                />
              </div>
              <p className="text-xs text-[var(--text-tertiary)] italic leading-relaxed border-t border-[#1A1820] pt-6">
                * Параметры изделия указаны в разложенном виде. Допустимая
                производственная погрешность +/- 15мм. Если вы сомневаетесь,
                рекомендуем выбрать размер побольше (oversize fit).
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="data-block bg-[#050408]" id="support">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-md text-center md:text-left">
            <h2 className="text-sm font-bold uppercase mb-2 tracking-widest text-white">
              Остались вопросы?
            </h2>
            <p className="text-xs text-[var(--text-secondary)] uppercase tracking-wide">
              HR-SUPPORT DEPARTMENT / EMPLOYEE EXPERIENCE
            </p>
          </div>
          <div className="flex gap-4">
            <a
              className="flex items-center gap-3 border border-[#2D2833] px-6 py-3 text-xs font-bold uppercase hover:border-[var(--electric-blue)] hover:text-[var(--electric-blue)] transition-all rounded-sm bg-[#0F0E14]"
              href="#"
            >
              <span className="material-symbols-outlined text-[18px]">
                forum
              </span>
              Telegram
            </a>
            <a
              className="flex items-center gap-3 border border-[#2D2833] px-6 py-3 text-xs font-bold uppercase hover:border-[var(--electric-blue)] hover:text-[var(--electric-blue)] transition-all rounded-sm bg-[#0F0E14]"
              href="#"
            >
              <span className="material-symbols-outlined text-[18px]">
                help
              </span>
              Knowledge Base
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#1A1820] bg-[#050408] mt-auto">
        <div className="max-w-7xl mx-auto px-6 h-10 flex items-center justify-between text-[10px] font-mono uppercase text-[var(--text-tertiary)]">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              System Online
            </span>
            <span>v4.0.1 (Stable)</span>
          </div>
          <div className="flex items-center gap-4">
             <a href="/admin" className="text-[var(--text-tertiary)] hover:text-white transition-colors cursor-pointer" title="Admin Access">
               <span className="material-symbols-outlined text-[14px]">
                 lock
               </span>
             </a>
             <span>Latency: 12ms</span>
             <span className="hidden md:inline">© 2024 Corp.Employee_Exp</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
