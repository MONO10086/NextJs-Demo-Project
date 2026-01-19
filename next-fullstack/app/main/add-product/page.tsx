import Link from "next/link";
import { createProduct } from "@/lib/products";

export default async function AddProductPage() {
    return (
        <>
            <div className="mb-8">
                <div className="flex items-center">
                    <div>
                        <h1 className="text-2xl font-semibold text-gray-900">Add Product</h1>
                        <p className="text-sm text-gray-500">Add a new product to your inventory</p>
                    </div>
                </div>
            </div>

            <div className="max-w-2xl">
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <form className="space-y-6" action={createProduct} >
                        {/* Product name */}
                        <div>
                            <label
                                htmlFor="name"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                Product Name *
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                                placeholder="Enter Product Name"
                            />
                        </div>
                        {/* Quantity & Price */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block text-sm font-medium text-gray-700 mb-2"
                                >
                                    Quantity *
                                </label>
                                <input
                                    type="number"
                                    id="quantity"
                                    name="quantity"
                                    required
                                    min={0}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                                    placeholder="0"
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block text-sm font-medium text-gray-700 mb-2"
                                >
                                    Price *
                                </label>
                                <input
                                    type="number"
                                    id="price"
                                    name="price"
                                    step={0.01}
                                    required
                                    min={0}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                                    placeholder="0.0"
                                />
                            </div>
                        </div>
                        {/* Sku */}
                        <div>
                            <label
                                htmlFor="sku"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                SKU(optional)
                            </label>
                            <input
                                type="text"
                                id="sku"
                                name="sku"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                                placeholder="Enter SKU"
                            />
                        </div>
                        {/* Stock */}
                        <div>
                            <label
                                htmlFor="lowStockAt"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                LowStock At(optional)
                            </label>
                            <input
                                type="number"
                                id="lowStockAt"
                                name="lowStockAt"
                                min={0}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                                placeholder="Enter low stock threshold"
                            />
                        </div>
                        {/* Actions */}
                        <div className="flex gap-5">
                            <button type="submit" className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700">Add Product</button>
                            <Link href="/main/inventory">
                                <button type="button" className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400">Cancel</button>
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}