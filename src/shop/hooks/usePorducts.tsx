import { useQuery } from '@tanstack/react-query'
import { getProductsActions } from '../actions/get-products.action'
import { useParams, useSearchParams } from 'react-router'

export const useProducts = () => {
  // Todo: viene lógica
  const { gender } = useParams();
  const [searchParams] = useSearchParams();

  const limit = searchParams.get('limit') || 9;
  const page = searchParams.get('page') || 1;
  const sizes = searchParams.get('sizes') || undefined;
  const query = searchParams.get('query') || undefined;

  const price = searchParams.get('price') || 'any';
  let minprice: number | undefined;
  let maxPrice: number | undefined;
  // interpreto el prarm price en otros dos
  if (price && price !== 'any') {
    if (price.includes('-')) {
      const [min, max] = price.split('-').map(Number);

      if (!isNaN(min)) minprice = min;
      if (!isNaN(max)) maxPrice = max;
    } else {
      minprice = Number(price.replace(/\D/g, ''));
    }
  }

  const offset = (Number(page) - 1) * Number(limit);

  return useQuery({
    queryKey: ['products', { offset, limit, sizes, query, gender, minprice, maxprice: maxPrice }],
    queryFn: () => getProductsActions({
      limit: isNaN(+limit) ? 9 : limit,
      offset: isNaN(offset) ? 0 : offset,
      sizes,
      query,
      gender,
      minPrice: minprice,
      maxPrice: maxPrice
    }),
    staleTime: 1000 * 60 * 5
  })
}
