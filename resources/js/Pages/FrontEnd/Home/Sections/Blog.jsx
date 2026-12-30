import { container, Heading, image, section } from './Shared';

const posts = [
    [
        '14 Mar',
        'Food & Health',
        'Healthy Fast Food: A Myth or Beautiful Reality',
        'James Writer',
        24,
    ],
    [
        '28 Feb',
        'Food Science',
        "Is Fast Food Getting Healthier? Here's What We Found",
        'Sarah Grain',
        18,
    ],
    [
        '05 Jan',
        'Recipes',
        "Innovative Hot Chickpeas Flake Crackin' Recipe at Home",
        'Chef Marcus',
        32,
    ],
];
export default function Blog() {
    return (
        <section id="blog" className={`${section} bg-[#f9f5f0] dark:bg-[#202328]`}>
            <div className={container}>
                <Heading eyebrow="News & Updates">
                    Our Latest <span className="text-[#e8281a] dark:text-[#ff887b]">Blog</span>{' '}
                    Posts
                </Heading>
                <div className="grid gap-6 md:grid-cols-3">
                    {posts.map(([date, tag, title, author, comments], i) => (
                        <article
                            key={title}
                            className="overflow-hidden rounded-[18px] bg-white shadow-[0_4px_18px_rgba(0,0,0,0.06)] dark:bg-[#292d31]"
                        >
                            <div className="relative">
                                <img
                                    src={image(`blog/${i + 1}.jpg`)}
                                    alt=""
                                    className="h-[195px] w-full object-cover"
                                />
                                <span className="absolute left-[14px] top-[14px] rounded-[9px] bg-[#e8281a] px-[11px] py-[5px] text-center font-bold leading-tight text-white">
                                    <span className="block text-lg">{date.split(' ')[0]}</span>
                                    <span className="text-[0.63rem] uppercase">
                                        {date.split(' ')[1]}
                                    </span>
                                </span>
                            </div>
                            <div className="p-5">
                                <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-[#e8281a] dark:text-[#ff887b]">
                                    {tag}
                                </p>
                                <h3 className="mt-[7px] text-base font-bold text-[#1a1a1a] dark:text-[#f5f2ee]">
                                    <a href="#blog">{title}</a>
                                </h3>
                                <p className="my-3 text-[0.76rem] text-[#bbb] dark:text-[#c0c5ca]">
                                    <i className="fas fa-user mr-1 text-[#e8281a]" />
                                    {author}{' '}
                                    <i className="fas fa-comment ml-3 mr-1 text-[#e8281a]" />
                                    {comments} Comments
                                </p>
                                <a
                                    href="#blog"
                                    className="text-[0.8rem] font-semibold text-[#e8281a] dark:text-[#ff887b]"
                                >
                                    Read More <i className="fas fa-arrow-right ml-1" />
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
