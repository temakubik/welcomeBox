import { RegistrationForm } from "@/components/registration-form";
import { SizeTable } from "@/components/size-table";
import { SectionHeader } from "@/components/section-header";
import { HeroImage } from "@/components/hero-image";
import Gallery from "@/components/gallery";
import fs from "fs";
import path from "path";

const hoodieSizes = [
  { size: "S (44-46)", width: "510", length: "670" },
  { size: "M (46-48)", width: "540", length: "690" },
  { size: "L (48-50)", width: "570", length: "710" },
  { size: "XL (50-52)", width: "600", length: "730" },
];

const tshirtSizes = [
  { size: "S (44-46)", width: "490", length: "680" },
  { size: "M (46-48)", width: "520", length: "700" },
  { size: "L (48-50)", width: "550", length: "720" },
  { size: "XL (50-52)", width: "580", length: "740" },
];

export default function HomePage() {
  const heroImagesDirectory = path.join(process.cwd(), "public/hero");
  let heroImages: string[] = [];
  
  try {
    heroImages = fs.readdirSync(heroImagesDirectory);
  } catch (error) {
    console.error("Error reading hero images directory:", error);
  }

  return (
    <div className="bg-[var(--charcoal-black)] text-white min-h-screen flex flex-col">
      <nav className="border-b border-[var(--border-color)] bg-[#050408]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <img src="/logo-box.svg" alt="Corp.Data_System" className="h-8 w-auto" />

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
            <div className="flex gap-4 w-full md:w-auto">
              <a
                className="w-full md:w-auto text-center bg-[var(--electric-blue)] text-white px-8 py-4 text-sm font-mono font-bold uppercase tracking-wider hover:bg-[var(--electric-blue-hover)] transition-all rounded-sm shadow-[0_4px_20px_rgba(123,54,255,0.3)] hover:shadow-[0_4px_25px_rgba(123,54,255,0.5)] hover:-translate-y-0.5"
                href="#registration"
              >
                Заполнить форму
              </a>
            </div>
          </div>
          <div className="w-full md:w-1/2 max-w-2xl relative">
             {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-[var(--electric-blue)] opacity-50"></div>
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-[var(--electric-blue)] opacity-50"></div>
            
            <HeroImage images={heroImages} />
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
          <div className="flex flex-col md:flex-row justify-between items-end mb-10">
            <SectionHeader 
              subtitle="Inventory_Specs"
              titleStart="Состав"
              titleEnd="Набора"
              description="Полный список оборудования и мерча версии v2.4"
            />
            <div className="text-xs font-bold text-[var(--text-tertiary)] uppercase tracking-widest mt-4 md:mt-0 border border-[#2D2833] py-2 px-4 rounded-sm bg-[#0A090E]">
              Standard Issue v2.4
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative aspect-square md:aspect-auto md:h-full w-full overflow-hidden rounded-sm border border-[#1A1820] bg-[#050408]">
              <img 
                src="/box-content.jpg" 
                alt="Состав набора" 
                className="absolute inset-0 w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050408] to-transparent opacity-60"></div>
              <div className="absolute bottom-6 left-6">
                <div className="text-xs font-bold text-[var(--electric-blue)] uppercase tracking-widest mb-2">
                  Welcome Box v2.4
                </div>
                <h3 className="text-xl font-bold uppercase text-white">
                  Полная экипировка
                </h3>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {[
                {
                  icon: "checkroom",
                  title: "Худи",
                  subtitle: "Oversize / Cotton 320g",
                },
                {
                  icon: "apparel",
                  title: "Футболка",
                  subtitle: "Regular / Organic Cotton",
                },
                {
                  icon: "battery_charging_full",
                  title: "Powerbank",
                  subtitle: "10 000 mAh / QC 3.0",
                },
                {
                  icon: "sticky_note_2",
                  title: "Стикерпак",
                  subtitle: "Vinyl / Die-cut",
                },
                {
                  icon: "verified",
                  title: "Значки",
                  subtitle: "Metal / Enamel",
                },
                {
                  icon: "cookie",
                  title: "Вкусняшки",
                  subtitle: "Energy Boost",
                },
              ].map((item) => (
                <div
                  className="flex items-center gap-4 p-4 border border-[#1A1820] bg-[#050408] hover:border-[#2D2833] transition-all group rounded-sm hover:translate-x-1"
                  key={item.title}
                >
                  <div className="w-10 h-10 bg-[#0F0E14] flex items-center justify-center rounded-sm group-hover:bg-[#15141A] transition-colors text-[var(--text-secondary)] group-hover:text-[var(--electric-blue)]">
                    <span className="material-symbols-outlined text-xl">
                      {item.icon}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase text-white">
                      {item.title}
                    </h4>
                    <p className="text-[10px] text-[var(--text-secondary)] uppercase tracking-wider">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Gallery />

      <section className="data-block bg-[#020203] relative" id="registration">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--electric-blue)] to-transparent opacity-30"></div>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-6 border-r-0 lg:border-r border-[#1A1820] pr-0 lg:pr-16">
              <SectionHeader 
                subtitle="Secure_Channel"
                titleStart="Регистрация"
                titleEnd="Заказа"
                description="Заполните форму для получения Welcome Box."
                className="mb-8"
              />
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
          <SectionHeader 
            subtitle="HR-SUPPORT"
            titleStart="Остались"
            titleEnd="Вопросы?"
            description="Служба поддержки сотрудников готова помочь."
          />
          <div className="flex gap-4 w-full md:w-auto">
            <a
                className="group flex-1 md:flex-none justify-center flex items-center gap-3 border border-[#2D2833] px-6 py-3 text-xs font-bold uppercase hover:border-[var(--electric-blue)] hover:text-[var(--electric-blue)] transition-all rounded-sm bg-[#0F0E14]"
                href="https://t.me/EvgeniyaAki"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg 
                  width="18" 
                  height="18" 
                  viewBox="0 0 32 32" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-[var(--text-secondary)] group-hover:text-current transition-colors duration-300"
                >
                  <path 
                    d="M21.1989 10.8538L13.5583 16.7042C13.5014 16.7478 13.4269 16.7614 13.3583 16.7406L4.63242 14.0973C4.42564 14.0347 4.42011 13.7439 4.62436 13.6735L27.6622 5.72725C27.8241 5.67138 27.9859 5.81161 27.9536 5.97987L24.1103 26.0047C24.0774 26.1763 23.8687 26.2449 23.7403 26.1263L15.5455 18.5547" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round"
                  />
                </svg>
                Telegram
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
