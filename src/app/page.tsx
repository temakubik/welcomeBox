import { RegistrationForm } from "@/components/registration-form";
import { SizeTable } from "@/components/size-table";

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
    <div className="bg-[var(--charcoal-black)] text-white">
      <nav className="border-b border-[#222] bg-[#0A0A0A] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-[var(--electric-blue)] flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-[16px]">
                deployed_code
              </span>
            </div>
            <span className="font-bold tracking-tighter text-sm uppercase">
              Corp.Data_System
            </span>
          </div>
          <div className="flex gap-6 text-[11px] font-bold uppercase tracking-widest text-[#666]">
            <a className="hover:text-white" href="#program">
              Программа
            </a>
            <a className="hover:text-white" href="#support">
              Поддержка
            </a>
            <a className="text-[var(--electric-blue)]" href="#registration">
              Welcome Box
            </a>
          </div>
        </div>
      </nav>

      <header className="data-block py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <div className="inline-block border border-[var(--electric-blue)] text-[var(--electric-blue)] text-[9px] font-bold px-2 py-0.5 mb-3 uppercase tracking-widest">
              Auth Required: Internal
            </div>
            <h1 className="text-3xl font-bold uppercase leading-none mb-2 tracking-tighter">
              Добро пожаловать в команду!
            </h1>
            <p className="text-sm text-[#888] max-w-xl mb-4 leading-snug">
              Система регистрации Welcome Box. Доступно после прохождения
              адаптации.
            </p>
            <div className="flex gap-2">
              <a
                className="bg-[var(--electric-blue)] text-white px-6 py-2 text-xs font-bold uppercase hover:brightness-110 transition-all"
                href="#registration"
              >
                Заполнить форму
              </a>
            </div>
          </div>
          <div className="w-full md:w-64">
            <div className="aspect-video bg-[#111] border border-[#222] overflow-hidden grayscale opacity-50">
              <img
                alt="Branded Welcome Box"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIV2BladzALNPN6vXG0J7MZkYmk_xnsAG37vB0ZucV6Cn8x5pGnqwz8cBudkvzIdjmf4lgyNaCm2WIZ0bd_9K5ilfaBeiBMG1DTIugwonabvO-RxoxhvERaCY8iq0YTB0J5Knhtc9RhtIAetjwrDWzOZ8CuJaqjkGnZ2pRP_c-nA5A1sYU1vI0vhN7ld-ZJyQHCG1HlAnOiCF5p5P5ONi2jzdtEssq5hnGquYHoetTZ6p9-K18xRw7NP7G1Z_buNnyTEyPHaE_gChA"
              />
            </div>
          </div>
        </div>
      </header>

      <section className="data-block bg-[#0D0D0D]" id="program">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-[var(--electric-blue)]">
              verified
            </span>
            <div>
              <h3 className="text-xs font-bold uppercase mb-1">
                Проверка статуса
              </h3>
              <p className="text-[11px] text-[#666] leading-tight">
                Программа для штатных сотрудников после испытательного срока.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-[var(--electric-blue)]">
              edit_note
            </span>
            <div>
              <h3 className="text-xs font-bold uppercase mb-1">
                Заполнение формы
              </h3>
              <p className="text-[11px] text-[#666] leading-tight">
                Выбор размеров и адреса доставки в регион.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-[var(--electric-blue)]">
              local_shipping
            </span>
            <div>
              <h3 className="text-xs font-bold uppercase mb-1">Получение</h3>
              <p className="text-[11px] text-[#666] leading-tight">
                Доставка курьером в течение 5-7 рабочих дней.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="data-block">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex justify-between items-end mb-6 border-l-2 border-[var(--electric-blue)] pl-4">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-widest">
                Состав набора
              </h2>
              <p className="text-[10px] text-[#555] uppercase mt-1">
                Kit Specifications &amp; Inventory
              </p>
            </div>
            <div className="text-[9px] font-bold text-[#444] uppercase tracking-widest">
              Standard Issue v2.4
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#222] border border-[#222]">
            {[
              {
                icon: "checkroom",
                title: "Оверсайз худи",
                subtitle: "Cotton / 320g",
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
              <div className="bg-[#0A0A0A] p-4" key={item.title}>
                <div className="aspect-square bg-[#111] mb-3 flex items-center justify-center grayscale">
                  <span className="material-symbols-outlined text-4xl opacity-20 text-white">
                    {item.icon}
                  </span>
                </div>
                <h4 className="text-xs font-bold uppercase text-white">
                  {item.title}
                </h4>
                <p className="text-[10px] text-[#555] uppercase mt-0.5">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="data-block bg-[#050505]" id="registration">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 border-r border-[#1a1a1a] pr-0 lg:pr-12">
              <h2 className="text-sm font-bold uppercase tracking-widest mb-8 text-[var(--electric-blue)]">
                Регистрация заказа
              </h2>
              <RegistrationForm />
            </div>
            <div className="lg:col-span-6 space-y-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-[var(--electric-blue)]">
                  straighten
                </span>
                <h3 className="text-[11px] font-bold uppercase tracking-[0.2em]">
                  Таблица размеров (мм)
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <SizeTable title="Худи (Oversize)" rows={hoodieSizes} />
                <SizeTable title="Футболка (Regular)" rows={tshirtSizes} />
              </div>
              <p className="text-[9px] text-[#444] italic leading-tight border-t border-[#1a1a1a] pt-4">
                * Параметры изделия в разложенном виде. Допустимая погрешность
                +/- 15мм.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="data-block bg-[#0A0A0A]" id="support">
        <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-md">
            <h2 className="text-xs font-bold uppercase mb-1 tracking-widest">
              Остались вопросы?
            </h2>
            <p className="text-[11px] text-[#555] uppercase">
              HR-SUPPORT DEPARTMENT / EMPLOYEE EXPERIENCE
            </p>
          </div>
          <div className="flex gap-2">
            <a
              className="flex items-center gap-2 border border-[#222] px-4 py-2 text-[10px] font-bold uppercase hover:border-[var(--electric-blue)] transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined text-[14px]">
                forum
              </span>
              Telegram
            </a>
            <a
              className="flex items-center gap-2 border border-[#222] px-4 py-2 text-[10px] font-bold uppercase hover:border-[var(--electric-blue)] transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined text-[14px]">
                help
              </span>
              Knowledge Base
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-4 h-4 bg-[#222] flex items-center justify-center">
                  <span className="material-symbols-outlined text-white text-[10px]">
                    deployed_code
                  </span>
                </div>
                <span className="font-bold tracking-tighter text-[11px] uppercase">
                  Corp.Portal_Sys
                </span>
              </div>
              <p className="text-[10px] text-[#444] leading-relaxed uppercase tracking-tighter">
                Internal Logistics Protocol v4.0.1
                <br />
                System status: <span className="text-green-900">Online</span>
              </p>
            </div>
            <div>
              <h5 className="font-bold text-[10px] mb-4 uppercase tracking-[0.2em] text-[#666]">
                Система
              </h5>
              <ul className="text-[10px] text-[#444] space-y-2 uppercase tracking-tight">
                <li>
                  <a className="hover:text-white" href="#">
                    Welcome Box
                  </a>
                </li>
                <li>
                  <a className="hover:text-white" href="#">
                    Inventory
                  </a>
                </li>
                <li>
                  <a className="hover:text-white" href="#">
                    Library
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-[10px] mb-4 uppercase tracking-[0.2em] text-[#666]">
                Помощь
              </h5>
              <ul className="text-[10px] text-[#444] space-y-2 uppercase tracking-tight">
                <li>
                  <a className="hover:text-white" href="#">
                    FAQ_Protocol
                  </a>
                </li>
                <li>
                  <a className="hover:text-white" href="#">
                    Shipping_Rules
                  </a>
                </li>
                <li>
                  <a className="hover:text-white" href="#">
                    HR_Contacts
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-[10px] mb-4 uppercase tracking-[0.2em] text-[#666]">
                Связь
              </h5>
              <ul className="text-[10px] text-[#444] space-y-2 uppercase tracking-tight">
                <li>
                  <a className="hover:text-white" href="#">
                    hr@company.com
                  </a>
                </li>
                <li>
                  <a className="hover:text-white" href="#">
                    +7 (495) 000-00-00
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-[#1a1a1a] gap-4">
            <p className="text-[9px] text-[#333] uppercase">
              © 2024 Corporate Employee Experience Team. All systems nominal.
            </p>
            <div className="flex gap-6">
              <a className="text-[9px] text-[#333] hover:text-white uppercase" href="#">
                Privacy_Policy
              </a>
              <a className="text-[9px] text-[#333] hover:text-white uppercase" href="#">
                Terms_of_Use
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
