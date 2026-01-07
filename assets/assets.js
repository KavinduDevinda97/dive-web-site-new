import about_us from './about-us.webp';
import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo.svg';
import logo_dark from './logo_dark.png';
import mail_icon from './mail_icon.png';
import mail_icon_dark from './mail_icon_dark.png';
import header_background from './hero.jpg';
import download_icon from './download-icon.png';
import hand_icon from './hand-icon.png';
import header_bg_color from './header-bg-color.png';
import moon_icon from './moon_icon.png';
import sun_icon from './sun_icon.png';
import arrow_icon from './arrow-icon.png';
import arrow_icon_dark from './arrow-icon-dark.png';
import menu_black from './menu-black.png';
import menu_white from './menu-white.png';
import close_black from './close-black.png';
import close_white from './close-white.png';
import web_icon from './web-icon.png';
import mobile_icon from './mobile-icon.png';
import ui_icon from './ui-icon.png';
import graphics_icon from './graphics-icon.png';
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
    code_icon,
    code_icon_dark,
    edu_icon,
    edu_icon_dark,
    project_icon,
    project_icon_dark,
    right_arrow_white,
    logo,
    logo_dark,
    mail_icon,
    mail_icon_dark,
    header_background,
    download_icon,
    hand_icon,
    header_bg_color,
    moon_icon,
    sun_icon,
    arrow_icon,
    arrow_icon_dark,
    menu_black,
    menu_white,
    close_black,
    close_white,
    web_icon,
    mobile_icon,
    ui_icon,
    graphics_icon,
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

export const workData = [
    {
        title: 'Frontend project',
        description: 'Web Design',
        bgImage: '/work-1.png',
    },
    {
        title: 'Geo based app',
        description: 'Mobile App',
        bgImage: '/work-2.png',
    },
    {
        title: 'Photography site',
        description: 'Web Design',
        bgImage: '/work-3.png',
    },
    {
        title: 'UI/UX designing',
        description: 'UI/UX Design',
        bgImage: '/work-4.png',
    },
]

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

export const infoList = [
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Languages', description: 'HTML, CSS, JavaScript React Js, Next Js' },
    { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'Education', description: 'B.Tech in Computer Science' },
    { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'Projects', description: 'Built more than 5 projects' }
];

export const toolsData = [
    assets.vscode, assets.firebase, assets.mongodb, assets.figma, assets.git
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