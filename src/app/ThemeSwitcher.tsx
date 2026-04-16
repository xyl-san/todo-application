"use client"

export default function ThemeSwitcher() {
  return <>
    <button onClick={() => document.documentElement.setAttribute('data-theme', 'light')} className="btn btn-sm">☀️ Light</button>
    <button onClick={() => document.documentElement.setAttribute('data-theme', 'dark')} className="btn btn-sm">🌙 Dark</button>
    <button onClick={() => document.documentElement.setAttribute('data-theme', 'cupcake')} className="btn btn-sm">🧁 Cupcake</button>
  </>
}