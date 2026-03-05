import IRecipe from "@/types/index.types"
import Image from "next/image"

export default async function Recipes() {
  const dbHost = process.env.DB_HOST
  const url = `${process.env.NEXT_PUBLIC_BACKEND}/api/recipes`
  const response = await fetch(url)
  const recipes = await response.json()

  console.log(dbHost)
  return (
    <section>
      <h1>Mes recettes</h1>
      <ul>
        {recipes.map((recipe: IRecipe) => (
          <li key={recipe.id}>
            <Image
              src={recipe.thumbnail}
              alt={recipe.title}
              width={1500}
              height={150}
            />
            {/* <img src={recipe.thumbnail} alt={recipe.title} /> */}
            <h2>{recipe.title}</h2>
          </li>
        ))}
      </ul>
    </section>
  )
}
