'use client'

import Link from "next/link"
import Image from "next/image"
// import { useRouter } from "next/navigation"
import { logEvent } from "@/lib/ga"

interface ProductCardProps {
    // objectId: string
    title: string
    image: string
    description: string
    slug: string
}

export default function ProductCard({ title, image, description, slug }: ProductCardProps) {
    // const router = useRouter()

    // function handleProductDetail(slug: string, objectId: string) {
    //     sessionStorage.setItem('productId', objectId)
    //     router.push(`/products/${slug}`)
    // }

    function handleClick() {
        logEvent('view_product', 'Product', `User clicked ${title}`)
    }

    return (
        <div className="bg-white shadow rounded-xl overflow-hidden hover:shadow-lg">
            <Image
                src={image}
                alt={title}
                className="w-full h-48 object-cover"
                width={300}
                height={400}
            />
            <div className="p-4">
                <h2 className="font-semibold text-lg mb-2">{title}</h2>
                <p className="text-gray-600 text-sm">{description}</p>
                <Link onClick={handleClick} href={`/products/${slug}`} className="inline-block mt-3 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Lihat Detail</Link>

                {/* Opsi kedua : untuk mengirimkan slug dan objectId (Harus Pakai CSR) */}
                {/* <button
                    onClick={() => handleProductDetail(slug, objectId)}
                    className="inline-block mt-3 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Lihat Detail</button> */}
            </div>
        </div>
    )
}
