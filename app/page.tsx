import Link from "next/link"

//Le composant page.tsx du dossier App = la route / de l'url de mon application
export default function Home() {
  return (
    <section>
      <ul>
        <li>
          <Link href="/a-propos">A propos</Link>
        </li>
      </ul>
    </section>
  )
}
