import { tesloApi } from '@/api/tesloApi';
import type { ProductsResponse } from '@/interfaces/products.response';

interface Options {
  limit?: number | string,
  offset?: number | string
  sizes?: string
  query?: string
  gender?: string
  minPrice?: number
  maxPrice?: number
}

export const getProductsActions = async (options: Options): Promise<ProductsResponse> => {

  const { limit, offset, sizes, query, gender, minPrice, maxPrice } = options;

  const { data } = await tesloApi.get<ProductsResponse>('/products', {
    params: {
      limit,
      offset,
      sizes,
      q: query,
      gender,
      minPrice,
      maxPrice
    }
  });

  const productsWithImageUrls = data.products.map(product => ({
    ...product,
    images: product.images.map(image => `${import.meta.env.VITE_API_URL}/files/product/${image}`)
  }))
  return {
    ...data,
    products: productsWithImageUrls
  };
}