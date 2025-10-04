import './globals.css'

export const metadata = {
  title: 'Shoe Hops - Learn Multiplication',
  description: 'A fun game for kids to learn multiplication through hops!',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}