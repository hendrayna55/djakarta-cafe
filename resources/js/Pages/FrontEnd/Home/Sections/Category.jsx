import { useHome } from '@/Contexts/FrontEnd/HomeContext';
import { useMenuData } from '@/Data/FrontEnd/menuData';
import { container, Heading, section } from './Shared';

/** Kategori yang punya menu unggulan, ditambah pilihan "Semua". */
export function useFeaturedCategories() {
    const { categories, menuItems } = useMenuData();
    const featured = menuItems.filter((item) => item.featured);

    return categories
        .map((category) => ({
            ...category,
            label: category.id === 'all' ? 'Semua' : category.label,
            total: featured.filter(
                (item) => category.id === 'all' || item.category === category.id,
            ).length,
        }))
        .filter((category) => category.id === 'all' || category.total > 0);
}

export default function Category() {
    const { category, setCategory, setSearch } = useHome();
    const categories = useFeaturedCategories();

    return (
        <section
            id="category"
            className={`${section} bg-cafe-surface-soft dark:bg-cafe-dark-surface`}
        >
            <div className={container}>
                <Heading
                    eyebrow="Pilihan menu"
                    description="Pilih kategori untuk melihat menu unggulan kami."
                >
                    Ingin menikmati apa hari ini?
                </Heading>
                <div className="flex flex-wrap justify-center gap-4">
                    {categories.map(({ id, label, image, total }) => (
                        <button
                            key={id}
                            type="button"
                            onClick={() => {
                                setCategory(id);
                                setSearch('');
                                document
                                    .getElementById('menu')
                                    ?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            aria-pressed={category === id}
                            className={`w-[calc(50%-0.5rem)] rounded-[18px] border-2 bg-white px-[14px] py-[22px] text-center shadow-[0_4px_18px_rgba(77,48,4,0.07)] transition duration-300 hover:-translate-y-[7px] hover:border-cafe-earth hover:shadow-[0_14px_38px_rgba(77,48,4,0.14)] dark:bg-cafe-dark-card sm:w-[170px] ${category === id ? '-translate-y-[7px] border-cafe-earth' : 'border-transparent'}`}
                        >
                            {image ? (
                                <img
                                    src={image}
                                    alt=""
                                    className="mx-auto mb-3 h-[86px] w-[86px] rounded-full object-cover"
                                />
                            ) : (
                                <span className="mx-auto mb-3 flex h-[86px] w-[86px] items-center justify-center rounded-full bg-cafe-surface text-3xl text-cafe-earth dark:bg-cafe-dark dark:text-cafe-tan">
                                    <i className="fas fa-utensils" aria-hidden="true" />
                                </span>
                            )}
                            <strong className="mb-[3px] block text-[0.86rem] font-semibold text-cafe-primary dark:text-cafe-dark-text">
                                {label}
                            </strong>
                            <span className="text-[0.73rem] text-[#786a5d] dark:text-cafe-dark-muted">
                                {total} menu
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
