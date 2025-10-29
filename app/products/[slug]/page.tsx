import { backendless } from "@/lib/backendless"
import Image from "next/image"

interface Props {
    params: { slug: string }
}

export default async function page({ params }: Props) {

    const res = await backendless.get('/data/Products')
    const products = res.data
    const item = products.find((p: any) => p.title.toLowerCase().replace(/\s+/g, '-' === params.slug))

    return (
        <main className="max-w-3xl mx-auto py-10 px-4">
            <Image
                width={300}
                height={300}
                src={item.image}
                alt={item.title}
                className="w-full h-72 object-cover rounded-lg shadow"
            />
            <h1 className="text-3xl font-bold mt-6">{item.title}</h1>
            <p className="text-gray-600 mt-4">{item.description}</p>
            <p className="mt-6 font-semibold text-lg text-blue-600">{item.stock}</p>
        </main>
    )
}
