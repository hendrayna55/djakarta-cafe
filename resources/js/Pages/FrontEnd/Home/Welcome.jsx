import FrontEndLayout from '@/Layouts/FrontEnd/FrontEndLayout';
import SearchOverlayPopUp from './Sections/SearchOverlayPopUp';
import Hero from './Sections/Hero';
import Marque from './Sections/Marque';
import Category from './Sections/Category';
import About from './Sections/About';
import Menu from './Sections/Menu';
import SpecialOffer from './Sections/SpecialOffer';
import Gallery from './Sections/Gallery';
import History from './Sections/History';
import Crew from './Sections/Crew';
import Hours from './Sections/Hours';
import Testimonial from './Sections/Testimonial';
import Reservation from './Sections/Reservation';
import Blog from './Sections/Blog';
import NewsLetter from './Sections/NewsLetter';
import Contact from './Sections/Contact';

export default function Welcome() {
    return (
        <FrontEndLayout title="Home">
            <SearchOverlayPopUp />
            <Hero />
            <Marque />
            <Category />
            <About />
            <Menu />
            <SpecialOffer />
            <Gallery />
            <History />
            <Crew />
            <Hours />
            <Testimonial />
            <Reservation />
            <Blog />
            <NewsLetter />
            <Contact />
        </FrontEndLayout>
    );
}
