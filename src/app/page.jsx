import About from "@/components/About";
import Home from "@/components/Home";

export default async function Page({ searchParams }) {
  const { preview } = await searchParams;

  if (preview === "about") {
    return <About />;
  }

  return <Home />;
}
