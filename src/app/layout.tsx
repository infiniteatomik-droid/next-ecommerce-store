import './globals.css';
import {Roboto} from 'next/font/google';// импортировал Roboto чтобы управлять текстом
import  Navigation from '../components/Navigation';
import { Suspense } from 'react';
const roboto = Roboto({// настройки Roboto
    subsets: ['latin'],// латинский текст, типа a b c
    weight: ['400', '700'],// жирность текста
})

export default function RootLayout({children}: {children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className={roboto.className}/*обращаюсь к стилям Roboto*/>
        <header
        style={{ padding: '20px', background: '#eee' }}>
          <strong>Логотип</strong>
          <Suspense fallback={<p>Loading...</p>}>
          <Navigation/>
          </Suspense>
        </header>
        <main style={{ padding: '20px' }}>
          {children}
        </main>
        <footer style={{ padding: '20px', background: '#ddd', marginTop: '20px' }}>
          © 2026 Мой первый Next.js сайт
        </footer>
      </body>
    </html>
  )
}