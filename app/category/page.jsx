import { auth } from "@/auth"
import { redirect } from "next/navigation"
import CategoryClient from "./CategoryClient"

export default async function Categories() {
  const session = await auth()
  if (!session) {
    redirect("/signin")
  }

  return <CategoryClient />
}