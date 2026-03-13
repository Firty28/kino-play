# FSD Архитектура проекта KinoPlay

## Структура слоев

### 📱 `app/`
Инициализация приложения, глобальные конфигурации и провайдеры.
```
app/
├── App.tsx          # Корневой компонент
├── App.css          # Глобальные стили приложения
└── main.tsx         # Точка входа приложения
```

### 📄 `pages/`
Полноэкранные страницы приложения (Home, Movies, Details и т.д.).
```
pages/
├── HomePage/
│   ├── ui/
│   │   └── HomePage.tsx
│   └── index.ts
└── ...
```

### 🎨 `widgets/`
Самостоятельные блоки функционала (Header, Sidebar, MovieCard и т.д.).
```
widgets/
├── Header/
│   ├── ui/
│   │   └── Header.tsx
│   ├── model/
│   │   └── hooks.ts
│   └── index.ts
└── ...
```

### ⚙️ `features/`
Отдельные пользовательские функции (поиск, фильтрация, добавление в избранное и т.д.).
```
features/
├── MovieFilter/
│   ├── ui/
│   │   └── MovieFilter.tsx
│   ├── model/
│   │   ├── store.ts
│   │   └── types.ts
│   ├── api/
│   │   └── movieFilterApi.ts
│   └── index.ts
└── ...
```

### 📦 `entities/`
Бизнес-сущности (Movie, User, Review и т.д.).
```
entities/
├── Movie/
│   ├── ui/
│   │   └── MovieCard.tsx
│   ├── model/
│   │   ├── types.ts
│   │   └── store.ts
│   ├── api/
│   │   └── movieApi.ts
│   └── index.ts
├── User/
└── ...
```

### 🛠️ `shared/`
Переиспользуемый код, не содержащий бизнес-логики.
```
shared/
├── ui/              # UI компоненты (Button, Input, Modal и т.д.)
├── lib/             # Утилиты и хелперы
├── types/           # Глобальные типы
└── styles/          # Глобальные стили
```

## Правила импортирования

✅ **Разрешено:**
```typescript
// Импорт из того же слоя
import { Button } from '@shared/ui'
import { MovieCard } from '@entities/Movie'

// Импорт из нижних слоев
import { useMovies } from '@entities/Movie'
```

❌ **Не разрешено:**
```typescript
// Импорт из верхних слоев
import { HomePage } from '@pages/HomePage'  // из entities/features/widgets

// Циклические зависимости
```

## Соглашение об экспортах

Каждый слой/фича должна иметь файл `index.ts` с публичным API:
```typescript
// entities/Movie/index.ts
export { MovieCard } from './ui/MovieCard'
export { useMovie } from './model/hooks'
export type { IMovie } from './model/types'
```

## Структура компонента

Типовая структура фичи/виджета:
```
Feature/
├── ui/              # UI компоненты
├── model/           # Бизнес-логика (zustand, hooks, типы)
├── api/             # API запросы
├── lib/             # Утилиты для этой фичи
└── index.ts         # Публичное API
```

## Алиасы для импортирования

В проекте настроены алиасы для удобства:
```typescript
@       // -> src/
@shared // -> src/shared
@entities
@features
@widgets
@pages
@app
```

Используй их везде!
