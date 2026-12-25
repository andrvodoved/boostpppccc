export const MAIN_NAV = [
  { label: "Главная", href: "/" },
  { label: "Повышение FPS", href: "/kak-povysit-fps-v-igrah/" },
  { label: "Оптимизация ПК", href: "/uskorenie-kompyutera/" },
  { label: "Разгон комплектующих", href: "/razgon-pk-i-optimizaciya-zheleza/" },
  { label: "Игры", href: "/igry/" },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: "Повышение FPS",
    links: [
      { label: "Как повысить FPS в играх", href: "/kak-povysit-fps-v-igrah/" },
      { label: "Как увеличить FPS в играх", href: "/kak-uvelichit-fps-v-igrah/" },
      { label: "Почему низкий FPS", href: "/pochemu-nizkiy-fps-v-igrah/" },
      { label: "Фризы и микрофризы", href: "/kak-ubrat-foto-i-mikrofrizy-v-igrah/" },
      { label: "Программы для повышения FPS", href: "/programmy-dlya-povysheniya-fps/" },
      { label: "Игры: CS2, GTA 5, Dota 2…", href: "/igry/" },
    ],
  },
  {
    title: "Оптимизация ПК",
    links: [
      { label: "Ускорение компьютера", href: "/uskorenie-kompyutera/" },
      { label: "Оптимизация Windows 11", href: "/optimizaciya-windows-11/" },
      { label: "Очистка от мусора", href: "/kak-ochistit-kompyuter-ot-musora/" },
      { label: "Очистка оперативной памяти", href: "/kak-ochistit-operativnuyu-pamyat/" },
      { label: "Лучшие настройки ПК для игр", href: "/luchshie-nastroyki-pk-dlya-igr/" },
      { label: "Нагрузка на процессор", href: "/kak-umenshit-nagruzku-na-processor/" },
    ],
  },
  {
    title: "Комплектующие",
    links: [
      { label: "Разгон оперативной памяти", href: "/razgon-operativnoy-pamyati/" },
      { label: "Разгон видеокарты", href: "/razgon-videokarty/" },
      { label: "Оптимизация видеокарты", href: "/kak-optimizirovat-videokartu/" },
      { label: "Разгон процессора", href: "/razgon-processora/" },
      { label: "Оптимизация HDD и SSD", href: "/optimizaciya-hdd-ssd/" },
      { label: "Разгон ПК и оптимизация железа", href: "/razgon-pk-i-optimizaciya-zheleza/" },
    ],
  },
  {
    title: "Проект",
    links: [
      { label: "Все статьи", href: "/stati/" },
      { label: "О проекте", href: "/about/" },
      { label: "Контакты", href: "/contacts/" },
      { label: "Политика конфиденциальности", href: "/privacy-policy/" },
      { label: "Пользовательское соглашение", href: "/terms/" },
      { label: "Отказ от ответственности", href: "/disclaimer/" },
    ],
  },
] as const;
