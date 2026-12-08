// roles.js — База ролей, пресетов и кастомных паков для «Вечера с мафией»

const DEFAULT_ROLES = [
  {
    id: "civilian",
    name: "Мирный житель",
    team: "peace", // peace | mafia | neutral
    teamLabel: "Мирные",
    icon: "🧑",
    nightAction: "none", // none | kill | check | heal | block | custom
    actionLabel: "Спит ночью",
    description: "Обычный житель города. Не имеет ночных способностей, но днем участвует в обсуждении и голосует за исключение подозреваемых."
  },
  {
    id: "mafia",
    name: "Мафия",
    team: "mafia",
    teamLabel: "Мафия",
    icon: "🔫",
    nightAction: "kill",
    actionLabel: "Устраняет игрока ночью",
    description: "Знает всех членов своей группировки. Каждую ночь мафия совещается и выбирает одну жертву среди остальных жителей."
  },
  {
    id: "don",
    name: "Дон мафии",
    team: "mafia",
    teamLabel: "Мафия",
    icon: "🎩",
    nightAction: "check",
    actionLabel: "Ищет Комиссара ночью",
    description: "Глава мафии. Принимает решающее слово при выборе жертвы, а также может ночью проверить одного игрока, чтобы узнать, не Комиссар ли он."
  },
  {
    id: "commissar",
    name: "Комиссар",
    team: "peace",
    teamLabel: "Мирные",
    icon: "🕵️",
    nightAction: "check",
    actionLabel: "Проверяет статус игрока",
    description: "Главный защитник города. Каждую ночь проверяет одного игрока и узнает, принадлежит ли тот к мафии."
  },
  {
    id: "doctor",
    name: "Доктор",
    team: "peace",
    teamLabel: "Мирные",
    icon: "🩺",
    nightAction: "heal",
    actionLabel: "Лечит одного игрока",
    description: "Ночью выбирает любого игрока (включая себя, но не дважды подряд). Если на этого игрока покушались ночью — он выживает."
  },
  {
    id: "mistress",
    name: "Любовница",
    team: "peace",
    teamLabel: "Мирные",
    icon: "💃",
    nightAction: "block",
    actionLabel: "Блокирует способность",
    description: "Проводит ночь с выбранным игроком, лишая его ночного хода и права голоса на следующем дневном обсуждении."
  },
  {
    id: "maniac",
    name: "Маньяк",
    team: "neutral",
    teamLabel: "Нейтрал",
    icon: "🔪",
    nightAction: "kill",
    actionLabel: "Устраняет любого игрока",
    description: "Одиночка, играющий сам за себя. Ночью устраняет одного игрока. Побеждает только если останется один на один с последним выжившим."
  }
];

const DEFAULT_PRESETS = [
  {
    id: "fast_6",
    name: "Быстрая партия (6 игроков)",
    playersCount: 6,
    description: "Динамичный режим для небольшой компании без лишних спецролей.",
    roles: { mafia: 2, commissar: 1, doctor: 1, civilian: 2 }
  },
  {
    id: "classic_8",
    name: "Классический город (8 игроков)",
    playersCount: 8,
    description: "Сбалансированный набор с Доном, Комиссаром и Доктором.",
    roles: { don: 1, mafia: 1, commissar: 1, doctor: 1, civilian: 4 }
  },
  {
    id: "chaos_10",
    name: "Город грехов (10 игроков)",
    playersCount: 10,
    description: "Максимальная интрига: в игру вступают Любовница и одиночка Маньяк.",
    roles: { don: 1, mafia: 2, commissar: 1, doctor: 1, mistress: 1, maniac: 1, civilian: 3 }
  }
];

// Утилиты для работы с пользовательскими ролями
const STORAGE_KEY = "evening_mafia_custom_roles";

function getCustomRoles() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCustomRoles(rolesArray) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rolesArray));
}

function getAllRoles() {
  return [...DEFAULT_ROLES, ...getCustomRoles()];
}
