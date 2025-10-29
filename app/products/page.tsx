import ProductCard from "@/components/ui/ProductCard"
import { backendless } from "@/lib/backendless"

export default async function page() {

    const response = await backendless.get('/data/Products')
    const products = response?.data

    if (!products) {
        return (
            <div className="w-screen h-screen flex justify-center items-center">
                <h1 className="text-blue-700 font-semibold">Loading ...</h1>
            </div>
        )
    }

    return (
        <main className="max-w-6xl mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold mb-6 text-center">Daftar Produk WarungKu</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {
                    products?.map((product: any) => {
                        return (
                            <ProductCard
                                key={product.objectId}
                                title={product.title}
                                image={product.image}
                                description={product.description}
                                slug={product.title.toLowerCase().replace(/\s+/g, '-')}

                            // opsi kedua : mengirimkan slug bersamaan dengan objectId (Harus Pakai CSR)
                            // objectId={product.objectId}
                            // slug={product.title.toLowerCase().replace(/\s+/g, '-')}
                            />
                        )
                    })
                }
            </div>
        </main>
    )
}
