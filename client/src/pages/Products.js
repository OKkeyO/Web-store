import React, { useEffect, useState } from 'react';
import { SlidersHorizontal, Search } from 'lucide-react';
import api from '../api/axios';
import MobileFilterDrawer from '../scripts/MobileFilterDrawer';
import SortDropdown from '../components/SortDropdown';
import FilterSidebar from '../components/FilterSidebar';
import ProductCard from '../components/ProductCard';
import { normalizeProduct } from '../utils/productAdapter';

const PAGE_LIMIT = 6;

const mapSortToParams = (sortBy) => {
    switch (sortBy) {
        case 'price-asc':
            return { sort_by: 'price', order: 'asc' };
        case 'price-desc':
            return { sort_by: 'price', order: 'desc' };
        case 'name-desc':
            return { sort_by: 'title', order: 'desc' };
        case 'name-asc':
        default:
            return { sort_by: 'title', order: 'asc' };
    }
};

const Products = () => {
    const [products, setProducts] = useState([]);
    const [meta, setMeta] = useState({
        total_items: 0,
        total_pages: 1,
        current_page: 1,
        limit: PAGE_LIMIT,
    });

    const [search, setSearch] = useState('');
    const [priceValues, setPriceValues] = useState([0, 3000]);
    const [selectedRatings, setSelectedRatings] = useState([]);
    const [sortBy, setSortBy] = useState('name-asc');
    const [page, setPage] = useState(1);
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // При изменении фильтров, поиска или сортировки возвращаемся на 1-ю страницу
    useEffect(() => {
        setPage(1);
    }, [search, priceValues, selectedRatings, sortBy]);

    useEffect(() => {
        let cancelled = false;

        const fetchProducts = async () => {
            setLoading(true);
            setError('');

            try {
                const { sort_by, order } = mapSortToParams(sortBy);
                const params = {
                    page,
                    limit: PAGE_LIMIT,
                    sort_by,
                    order,
                };

                if (search.trim()) {
                    params.search = search.trim();
                }
                if (priceValues[0] > 0) {
                    params.min_price = priceValues[0];
                }
                if (priceValues[1] < 3000) {
                    params.max_price = priceValues[1];
                }
                if (selectedRatings.length > 0) {
                    params.min_rating = Math.min(...selectedRatings);
                }

                const { data } = await api.get('/products', { params });
                if (cancelled) return;

                const rawItems = Array.isArray(data.items) ? data.items : [];
                setProducts(rawItems.map((item, idx) => normalizeProduct(item, idx)));

                if (data.meta) {
                    setMeta(data.meta);
                } else {
                    setMeta({
                        total_items: rawItems.length,
                        total_pages: 1,
                        current_page: page,
                        limit: PAGE_LIMIT,
                    });
                }
            } catch (err) {
                if (!cancelled) {
                    setError(
                        err.response?.data?.message || 'Не удалось загрузить каталог товаров.'
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        fetchProducts();

        return () => {
            cancelled = true;
        };
    }, [page, search, priceValues, selectedRatings, sortBy]);

    return (
        <div className="container mx-auto px-4 py-6 lg:px-8">
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                    <h1 className="mb-1 text-2xl font-bold text-gray-900">
                        Premium Electronics
                    </h1>
                    <p className="text-gray-600">
                        Discover our curated collection of high-quality tech products
                    </p>
                </div>

                <div className="relative w-full md:w-80">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Поиск по названию или описанию..."
                        className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-9 pr-3 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                </div>
            </div>

            <button
                type="button"
                onClick={() => setIsMobileOpen(true)}
                className="mb-4 flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm transition-colors hover:bg-gray-50 lg:hidden"
            >
                <SlidersHorizontal className="h-5 w-5" />
                Filters
            </button>

            <MobileFilterDrawer
                isOpen={isMobileOpen}
                onClose={() => setIsMobileOpen(false)}
                priceValues={priceValues}
                setPriceValues={setPriceValues}
                selectedRatings={selectedRatings}
                setSelectedRatings={setSelectedRatings}
            />

            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-gray-600">
                    {meta.total_items} products
                </p>
                <SortDropdown sortBy={sortBy} setSortBy={setSortBy} />
            </div>

            <div className="flex gap-8">
                <aside className="hidden w-64 flex-shrink-0 lg:block">
                    <FilterSidebar
                        priceValues={priceValues}
                        setPriceValues={setPriceValues}
                        selectedRatings={selectedRatings}
                        setSelectedRatings={setSelectedRatings}
                    />
                </aside>

                <div className="flex-1">
                    {error && (
                        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    {loading ? (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {Array.from({ length: PAGE_LIMIT }).map((_, idx) => (
                                <div
                                    key={idx}
                                    className="h-80 animate-pulse rounded-lg border border-gray-200 bg-white p-4"
                                />
                            ))}
                        </div>
                    ) : products.length === 0 ? (
                        <div className="rounded-lg border border-gray-200 bg-white p-10 text-center text-gray-500">
                            Товары по заданным параметрам не найдены.
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {products.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>

                            {meta.total_pages > 1 && (
                                <div className="mt-8 flex items-center justify-center gap-2">
                                    <button
                                        type="button"
                                        disabled={page <= 1}
                                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                                        className="rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        Назад
                                    </button>
                                    <span className="px-3 text-sm text-gray-700">
                    Страница {meta.current_page} из {meta.total_pages}
                  </span>
                                    <button
                                        type="button"
                                        disabled={page >= meta.total_pages}
                                        onClick={() =>
                                            setPage((p) => Math.min(meta.total_pages, p + 1))
                                        }
                                        className="rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        Вперёд
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Products;