import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLinkIcon } from "lucide-react"
import { ProductCard } from "./ProductCard"
import { products } from "@/constants/products"

  export const ProductsContent = () => {
      return (
        <div className='mx-auto max-w-[1448px] my-10 px-5'>
  <Card>
    <CardHeader>
      <CardTitle className='text-fuchsia-600 text-3xl font-mono font-bold'>Uzum Market</CardTitle>
      <CardDescription>Card Description</CardDescription>
    </CardHeader>

    <CardAction>
      <a
        href="https://uzum.uz/ru/search?query=hp&needsCorrection=1"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Button variant="ghost" className="cursor-pointer flex items-center gap-2">
          More products <ExternalLinkIcon />
        </Button>
      </a>
    </CardAction>
    <CardContent className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id}
          img={product.img}
          name={product.name}
          price={product.price}
          aksiya={product.aksiya}
          reting={product.reting}
          reviews={product.reviews}
        />
      ))}
</CardContent>
  </Card>
</div>

      )
    }