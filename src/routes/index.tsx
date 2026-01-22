import { createFileRoute } from '@tanstack/react-router'
import { ProductsContent } from '@/components/ProductsContent'
import { Header } from '@/components/Header'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <>
    <Header />
    <ProductsContent />
    </>
  )
}
