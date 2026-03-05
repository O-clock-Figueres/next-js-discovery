import Link from "next/link"

export default function Header() {
  return (
    <header>
      Mon super site
      <ul>
        <li>
          <Link href="/a-propos">à propos</Link>
        </li>
        <li>
          <Link href="/contact">contact</Link>
        </li>
        <li>
          <Link href="/recipes">recettes</Link>
        </li>
        <li>
          <Link href="/recipes/cheesecake">recette du cheesecake</Link>
        </li>
        <li>
          <Link href="/dashboard/account">Mon compte</Link>
        </li>
        <li>
          <Link href="/dashboard/home">Admin</Link>
        </li>
      </ul>
    </header>
  )
}
