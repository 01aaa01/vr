import { Heart, Search, ShoppingCart, User } from "lucide-react"
import { Button } from "@/components/ui/button"

export const Header = () => {
  return (
      <>
      <div className='mx-auto max-w-[1440px] my-10 px-5 flex justify-center items-center gap-35'>
        <h1 className='font-mono text-4xl font-bold'>Exclusive</h1>
        <div className="flex gap-6 justify-center items-center">
        <a href="">Home</a>
        <a href="">Contact</a>
        <a href="">About</a>
        <a href="">Sign Up</a>
        </div>
        <Button className="cursor-pointer" variant="outline">
        What are you looking for?
        <Search/>
        </Button>
        <div className="flex gap-4 justify-center items-center">
        <Heart className="cursor-pointer" />
        <ShoppingCart className="cursor-pointer" />
        <User className="cursor-pointer" />
        </div>
      </div>
      </>
  )
}
