# Диспетчерский интерфейс системы связи "Машинист-Диспетчер"

![Next.js](https://img.shields.io/badge/Next.js-13+-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)

Веб-интерфейс диспетчера для системы оперативной связи между машинистом и диспетчером. Реализован на современном стеке технологий с фокусом на надежность и удобство использования.

## Технологии

- **Next.js 13+** - React фреймворк с App Router
- **TypeScript** - Статическая типизация
- **Tailwind CSS** - Утилитарные CSS стили
- **React Query** - Управление состоянием и кэширование

## Быстрый старт

### Предварительные требования

- Node.js 18.17 или выше
- npm, yarn или pnpm

### Установка

1. Клонируйте репозиторий:

```bash
git clone https://github.com/thrandishow/quietfront
cd quietfront
```

2. Установите зависимости:

```bash
npm install
# или
yarn install
# или
pnpm install
```

3. Настройте переменные окружения:

```bash
cp .env.example .env.local
```

Отредактируйте `.env.local` файл, добавив необходимые ключи API.

4. Запустите сервер разработки:

```bash
npm run dev
# или
yarn dev
# или
pnpm dev
```

5. Откройте [http://localhost:3000](http://localhost:3000) в браузере.

## Структура проекта

## 🔧 Скрипты

- `npm run dev` - Запуск сервера разработки
- `npm run build` - Сборка для продакшена
- `npm run start` - Запуск продакшн сборки
- `npm run lint` - Проверка кода линтером
- `npm run test` - Запуск тестов
- `npm run type-check` - Проверка TypeScript типов

---

## Связанные проекты

- [Backend STT](https://github.com/thrandishow/zeronoise-stt)

---

_Разработано с ❤️ RUT MIIT_
