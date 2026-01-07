import about_us from './about-us.webp';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo.svg';
import header_background from './hero.jpg';
import moon_icon from './moon_icon.png';
import arrow_icon from './arrow-icon.png';
import menu_black from './menu-black.png';
import close_black from './close-black.png';
import close_white from './close-white.png';
import right_arrow from './right-arrow.png';
import send_icon from './send-icon.png';
import right_arrow_bold from './right-arrow-bold.png';
import right_arrow_bold_dark from './right-arrow-bold-dark.png';
import { UserCheck, MapPin, Shield, Leaf, Compass } from "lucide-react";
import scuba_icon from './scuba.jpg';
import padi_icon from './padi.jpg';
import snorkel_icon from './snorkelling.jpg';
import fun_dive_icon from './fun-dive.jpg';
import poster_image from './banner-image.png';
import gallery_one from './gallery-1.webp';
import gallery_two from './gallery-2.webp';
import gallery_three from './gallery-3.webp';
import gallery_four from './gallery-4.webp';
import footer_logo from './footer-logo.png'

export const assets = {
    about_us,
    right_arrow_white,
    logo,

    header_background,
    moon_icon,
    arrow_icon,
    menu_black,
    close_black,
    close_white,
    right_arrow,
    send_icon,
    right_arrow_bold,
    right_arrow_bold_dark,
    scuba_icon,
    padi_icon,
    snorkel_icon,
    fun_dive_icon,
    poster_image,
    gallery_one,
    gallery_two,
    gallery_three,
    gallery_four,
    footer_logo
  
};



export const galleryImages = [
  gallery_one,
  gallery_two,
  gallery_three,
  gallery_four,
];

export const ourServiceData = [
  {
    icon: assets.scuba_icon, 
    title: 'Scuba Diving',
    description: 'Explore vibrant coral reefs and marine life with guided scuba diving experiences suitable for beginners and certified divers.',
    link: '',
  },
  {
    icon: assets.padi_icon, 
    title: 'PADI Certification',
    description: 'Become a certified diver with internationally recognized PADI courses led by professional and experienced instructors.',
    link: '',
  },
  {
    icon: assets.snorkel_icon, 
    title: 'Snorkelling',
    description: 'Enjoy safe and relaxing snorkelling trips to discover colorful underwater life in crystal-clear tropical waters.',
    link: '/services/snorkelling',
  },
  {
    icon: assets.fun_dive_icon, 
    title: 'Fun Dives',
    description: 'Perfect for certified divers who want to enjoy exciting dive sites, wreck dives, and unforgettable underwater adventures.',
    link: '',
  },
];



const aboutCards = [
  {
    
    title: "Expert Dive Guides",
    description:
      "Certified dive professionals ensuring safe",
    icon: UserCheck, // Lucide icon component
  },
  {
   
    title: "Stunning Dive Locations",
    description:
      "Explore crystal-clear waters, vibrant coral reefs",
    icon: MapPin,
  },
  {
   
    title: "Safety First",
    description:
      "Top-quality equipment and strict safety protocols ",
    icon: Shield,
  },
  {
    id: 4,
    title: "Eco-Friendly Diving",
    description:
      "Responsible diving practices",
    icon: Leaf,
  },
 
];

export default aboutCards;