import LikeCounter from "./component/likeCounter/LikeCounter"

//le dossier a-propos = la route /a-propos et génère le composant page.tsx pour l'affichage
export default function About() {
  return (
    <>
      <h1>Bienvenu sur la page à propos</h1>
      <h2>Si tu aimes ce site met un like</h2>
      <LikeCounter />
    </>
  )
}
