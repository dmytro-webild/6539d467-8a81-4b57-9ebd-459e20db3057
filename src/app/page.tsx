"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Coffee, Wine } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumSizeLargeTitles"
        background="fluid"
        cardStyle="outline"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Accueil",
          id: "hero",
        },
        {
          name: "Restaurant",
          id: "about",
        },
        {
          name: "Bar & Vins",
          id: "bar-features",
        },
        {
          name: "Menu",
          id: "product",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="LIBERTÀ"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="LIBERTÀ, l'incontournable italien"
      description="Venez vivre une expérience festive au cœur de la Visitation au Mans. Pizzas napolitaines au feu de bois et cuisine corse vous attendent."
      buttons={[
        {
          text: "Réservez votre table",
          href: "tel:0243830040",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/chef-white-uniform-prepare-pizzaa_1157-27019.jpg"
      imageAlt="Restaurant Libertà intérieur"
      showBlur={true}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="La Famiglia Libertà"
      description="Située au cœur de la Visitation, notre enseigne est connue pour ses fours à pizza exposés et son univers branché. Nous vous accueillons dans une ambiance chaleureuse et familiale, 7j/7."
      bulletPoints={[
        {
          title: "Cuisine Italienne-Corse",
          description: "Un mélange de saveurs authentiques pour un voyage culinaire unique.",
        },
        {
          title: "Pizzas au feu de bois",
          description: "La spécialité de la maison, préparée avec des ingrédients de qualité.",
        },
        {
          title: "Ouvert 7j/7",
          description: "Pour vos déjeuners et dîners, nous sommes là à toute heure.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/group-friends-cheering-with-wine-glasses-restaurant_23-2150520071.jpg"
      imageAlt="Cuisine et ambiance Libertà"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="bar-features" data-section="bar-features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Cocktails Signature",
          description: "Des créations originales pour vos soirées festives.",
          icon: Wine,
        },
        {
          title: "Carte des Vins",
          description: "Une sélection raffinée de vins italiens et corses.",
          icon: Wine,
        },
        {
          title: "Mocktails Frais",
          description: "Des boissons rafraîchissantes sans alcool pour tous.",
          icon: Coffee,
        },
      ]}
      title="L'Angolo del Bar"
      description="Découvrez notre sélection de cocktails, mocktails et notre carte des vins soigneusement choisis pour accompagner vos plats."
    />
  </div>

  <div id="product" data-section="product">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Pizza Napolitaine",
          price: "14€",
          variant: "Spécialité",
          imageSrc: "http://img.b2bpic.net/free-photo/baking-delicious-pizza-with-wood-fired-oven_23-2150134253.jpg?_wi=1",
        },
        {
          id: "p2",
          name: "Pasta Carbonara",
          price: "16€",
          variant: "Classique",
          imageSrc: "http://img.b2bpic.net/free-photo/pasta-with-shrimps-tomatoes-grated-cheese_141793-896.jpg",
        },
        {
          id: "p3",
          name: "Spritz Libertà",
          price: "9€",
          variant: "Cocktail",
          imageSrc: "http://img.b2bpic.net/free-photo/rose-iced-cocktail-table_140725-5434.jpg",
        },
        {
          id: "p4",
          name: "Dolce Vita Dessert",
          price: "8€",
          variant: "Sucré",
          imageSrc: "http://img.b2bpic.net/free-photo/baking-delicious-pizza-with-wood-fired-oven_23-2150134253.jpg?_wi=2",
        },
      ]}
      title="Notre Menu"
      description="Découvrez nos spécialités maison, préparées avec passion par notre chef."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "La Marmotte",
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-having-lunch-together-restaurant_23-2150520109.jpg?_wi=1",
        },
        {
          id: "t2",
          name: "Ruthy Sak",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-eating-salad-cafe_1303-25278.jpg",
        },
        {
          id: "t3",
          name: "Petit Futé",
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-couple-spend-time-restaurant_1157-20502.jpg",
        },
        {
          id: "t4",
          name: "Client Conquis",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-tasty-pasta-plate_23-2149325264.jpg",
        },
        {
          id: "t5",
          name: "Julien M.",
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-having-lunch-together-restaurant_23-2150520109.jpg?_wi=2",
        },
      ]}
      cardTitle="Avis de nos clients"
      cardTag="4,5/5 sur 4,2k avis"
      cardAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Réservez une table"
      title="Contactez-nous"
      description="Pour toute demande d'information, menu de groupe ou privatisation, n'hésitez pas à nous écrire."
      buttonText="Envoyer"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="LIBERTÀ"
      leftLink={{
        text: "1 Rue Gambetta, 72000 Le Mans",
        href: "https://maps.google.com",
      }}
      rightLink={{
        text: "libertalemans@gmail.com",
        href: "mailto:libertalemans@gmail.com",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
