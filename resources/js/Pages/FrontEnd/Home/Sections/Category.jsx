import { useHome } from '@/Contexts/FrontEnd/HomeContext';
import { categories as menuCategories, menuItems } from '@/Data/FrontEnd/menuData';
import { container, Heading, image, section } from './Shared';

const categoryImages = {
    all: 'category/1.jpg',
    burgers: 'category/2.jpg',
    pizza: 'category/3.jpg',
    chicken: 'category/4.jpg',
    wraps: 'category/5.jpg',
    desserts: 'category/6.jpg',
    pasta: 'menu/6.jpg',
};

export const categories = menuCategories
    .filter(
        ({ id }) => id === 'all' || menuItems.some((item) => item.featured && item.category === id),
    )
    .map(({ id, label }) => [id, id === 'all' ? 'Semua' : label]);

export default function Category() {
    const { category, setCategory, setSearch } = useHome();
    return (
        <section
            id="category"
            className={`${section} bg-cafe-surface-soft dark:bg-cafe-dark-surface`}
        >
            <div className={container}>
                <Heading
                    eyebrow="Pilihan menu"
                    description="Pilih kategori untuk melihat contoh menu unggulan. Data menu masih menggunakan data contoh."
                >
                    Ingin menikmati apa hari ini?
                </Heading>
                <div className="flex flex-wrap justify-center gap-4">
                    {categories.map(([id, name]) => (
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
                            <img
                                src={image(categoryImages[id])}
                                alt=""
                                className="mx-auto mb-3 h-[86px] w-[86px] rounded-full object-cover"
                            />
                            <strong className="mb-[3px] block text-[0.86rem] font-semibold text-cafe-primary dark:text-cafe-dark-text">
                                {name}
                            </strong>
                            <span className="text-[0.73rem] text-[#786a5d] dark:text-cafe-dark-muted">
                                {
                                    menuItems.filter(
                                        (item) =>
                                            item.featured && (id === 'all' || item.category === id),
                                    ).length
                                }{' '}
                                menu
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
