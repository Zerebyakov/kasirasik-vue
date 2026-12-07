
# KasirAsik Vue

Frontend aplikasi KasirAsik menggunakan **Vue 3** dan **Vite**.

## Tech Stack

- Vue 3 & Vite
- Vue Router & Pinia
- Axios
- Lucide Vue Next
- GSAP & VueUse
- Tailwind CSS 3
- Vitest & Vue Test Utils

## Installation

### 1. Create Project

```bash
npm create vite@latest frontend -- --template vue
cd frontend
npm install
```

### 2. Install Dependencies

```bash
npm install vue-router pinia axios lucide-vue-next gsap @vueuse/core
```

### 3. Install Tailwind CSS

```bash
npm install -D tailwindcss@3.4.17 postcss autoprefixer
npx tailwindcss init -p
```

### 4. Install Testing Dependencies

```bash
npm install -D vitest @vue/test-utils jsdom
```

## Development

```bash
npm run dev
```

## Production Build

```bash
npm run build
```
