import { useHome } from '@/Contexts/FrontEnd/HomeContext';
import { container, Heading, image, section } from './Shared';

export const categories = [
    ['all', 'All Items', '99 items'],
    ['burgers', 'Burgers', '24 items'],
    ['pizza', 'Pizza', '18 items'],
    ['chicken', 'Fried Chicken', '15 items'],
    ['wraps', 'Wraps', '12 items'],
    ['desserts', 'Desserts', '20 items'],
];

export default function Category() {
    const { category, setCategory, setSearch } = useHome();
    return (
        <section id="category" className={`${section} bg-[#fff8f0] dark:bg-[#202328]`}>
            <div className={container}>
                <Heading
                    eyebrow="What We Offer"
                    description="From sizzling burgers to exotic world cuisines - find your favourite in our menu"
                >
                    Browse by <span className="text-[#e8281a] dark:text-[#ff887b]">Category</span>
                </Heading>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                    {categories.map(([id, name, count], index) => (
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
                            className={`rounded-[15px] border-2 bg-white px-[14px] py-[22px] text-center shadow-[0_4px_18px_rgba(0,0,0,0.06)] transition duration-300 hover:-translate-y-[7px] hover:border-[#e8281a] hover:shadow-[0_14px_38px_rgba(232,40,26,0.14)] dark:bg-[#292d31] ${category === id ? '-translate-y-[7px] border-[#e8281a]' : 'border-transparent'}`}
                        >
                            <img
                                src={image(`category/${index + 1}.jpg`)}
                                alt=""
                                className="mx-auto mb-3 h-[86px] w-[86px] rounded-full object-cover"
                            />
                            <strong className="mb-[3px] block text-[0.86rem] font-semibold text-[#1a1a1a] dark:text-[#f5f2ee]">
                                {name}
                            </strong>
                            <span className="text-[0.73rem] text-[#bbb] dark:text-[#c0c5ca]">
                                {count}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
