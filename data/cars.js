/* ============================================================
   NIGHTDRIVE — АВТОПАРК
   Щоб додати авто: скопіюйте один блок { ... }, змініть дані,
   покладіть фото в img/cars/ і пересоберіть сайт. Компоненти
   (картка, фільтри, сторінка авто, форма) нічого правити не треба.

   Поля:
     id          — латиницею, без пробілів (стає адресою #car-<id>)
     brand/model — марка й модель
     year        — рік випуску
     category    — тип кузова: 'sedan' | 'suv' | 'hatch' | 'minivan' | 'coupe'
     class       — клас оренди: 'economy' | 'comfort' | 'business' | 'premium'
     transmission— 'automatic' | 'manual'
     fuel        — 'petrol' | 'diesel' | 'hybrid' | 'electric'
     seats       — кількість місць
     engine      — двигун (напр. '2.0 TDI'); power — к.с.; accel — розгін 0–100, с
     gears       — кількість ступенів або 'cvt' (варіатор); drive — 'fwd' | 'rwd' | 'awd'
     (техдані — заводські для цієї моделі; уточнити під конкретне авто)
     price       — ціна за добу, грн
     status      — 'available' | 'service' (на обслуговуванні)
     booked      — зайняті дати [з, по] у форматі РРРР-ММ-ДД
     photos      — перше фото = головне; '-sm' версію для картки робить build
     description — опис українською й англійською

   УВАГА: дані нижче — поточні демо-дані проєкту (ціни, роки, зайняті
   дати). Актуальні ціну й наявність підтверджує менеджер.
   ============================================================ */
window.ND_CARS = [
  {
    id: 'vw-tiguan',
    brand: 'Volkswagen', model: 'Tiguan Allspace', year: 2022,
    category: 'suv', class: 'business',
    transmission: 'automatic', fuel: 'diesel', seats: 7,
    engine: '2.0 TDI', power: 200, accel: 8.4, gears: 7, drive: 'awd',
    price: 2400, status: 'available',
    booked: [],
    photos: ['img/cars/vw-tiguan-1.jpg', 'img/cars/vw-tiguan-2.jpg', 'img/cars/vw-tiguan-3.jpg'],
    description: {
      uk: 'Просторий семимісний кросовер для сімейних поїздок і далеких маршрутів. Третій ряд сидінь, місткий багажник і впевнена поведінка на трасі.',
      en: 'A spacious seven-seat crossover for family trips and long drives. Third-row seating, a generous boot and composed handling on the motorway.'
    }
  },
  {
    id: 'toyota-corolla',
    brand: 'Toyota', model: 'Corolla', year: 2023,
    category: 'sedan', class: 'economy',
    transmission: 'automatic', fuel: 'hybrid', seats: 5,
    engine: '1.8 Hybrid', power: 140, accel: 9.1, gears: 'cvt', drive: 'fwd',
    price: 1400, status: 'available',
    booked: [['2026-12-24', '2026-12-28']],
    photos: ['img/cars/toyota-corolla-1.jpg', 'img/cars/toyota-corolla-2.jpg', 'img/cars/toyota-corolla-3.jpg'],
    description: {
      uk: 'Економний і тихий седан для міста та відряджень. Легко паркується, мало витрачає і не втомлює в заторах.',
      en: 'An efficient, quiet saloon for city driving and business trips. Easy to park, light on fuel and relaxed in traffic.'
    }
  },
  {
    id: 'jeep-wagoneer',
    brand: 'Jeep', model: 'Wagoneer', year: 2023,
    category: 'suv', class: 'premium',
    transmission: 'automatic', fuel: 'petrol', seats: 7,
    engine: '5.7 V8 eTorque', power: 392, accel: 7.1, gears: 8, drive: 'awd',
    price: 3900, status: 'available',
    booked: [['2026-12-17', '2026-12-21']],
    photos: ['img/cars/jeep-wagoneer-1.jpg', 'img/cars/jeep-wagoneer-2.jpg', 'img/cars/jeep-wagoneer-3.jpg'],
    description: {
      uk: 'Великий повнорозмірний позашляховик преміум-класу. Багато місця для сімох, високий комфорт і характер для дороги будь-якої довжини.',
      en: 'A full-size premium SUV with room for seven, high comfort and real presence for a road of any length.'
    }
  },
  {
    id: 'honda-accord',
    brand: 'Honda', model: 'Accord', year: 2008,
    category: 'sedan', class: 'comfort',
    transmission: 'automatic', fuel: 'petrol', seats: 5,
    engine: '2.4 i-VTEC', power: 190, accel: 9.4, gears: 5, drive: 'fwd',
    price: 1700, status: 'available',
    booked: [['2027-01-02', '2027-01-05']],
    photos: ['img/cars/honda-accord-1.jpg', 'img/cars/honda-accord-2.jpg', 'img/cars/honda-accord-3.jpg'],
    description: {
      uk: 'Класичний седан бізнес-формату: плавний хід, просторий салон і надійність, перевірена часом.',
      en: 'A classic executive-style saloon: a smooth ride, a roomy cabin and time-proven reliability.'
    }
  }
];
