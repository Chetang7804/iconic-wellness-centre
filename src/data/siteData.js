export const siteData = {
  brand: {
    name: 'Iconic wellness Centre',
    heroTitle: 'Iconic Spa & Wellness Centre',
    logoUrl: '/assets/images/logo.png',
    faviconUrl: '/assets/images/favicon.ico',
    phone: '96854 31567',
    phoneHref: 'tel:96854 31567',
    drawerPhoneHref: 'tel: 96854 31567',
    email: 'iconicspawellnesscentre@gmail.com',
    emailHref: 'mailto:iconicspawellnesscentre@gmail.com',
    addressShort:
      'Shop no.109, The Zodiac Mall, 1st Floor, Scheme no. 140, Indore Or Call Us To Book Your Slot- 96854 31567.',
    addressFooter:
      'Shop no.109, The Zodiac Mall, 1st Floor, Scheme no. 140 , Indore',
    addressMapLabel:
      'Visit us: Shop no.109, The Zodiac Mall, 1st Floor, Scheme no. 140 , Indore',
    mapEmbedHome:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.656880465029!2d75.9128733354126!3d22.703813600000014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962e3dd6a3b3d53%3A0xc87d65698de20ef8!2sThe%20Iconic%20Spa!5e0!3m2!1sen!2sin!4v1797596403433!5m2!1sen!2sin',
    mapEmbedContact:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.656880465029!2d75.9128733354126!3d22.703813600000014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962e3dd6a3b3d53%3A0xc87d65698de20ef8!2sThe%20Iconic%20Spa!5e0!3m2!1sen!2sin!4v1797596403433!5m2!1sen!2sin',
  },

  nav: {
    links: [{ label: 'Home', to: '/' }],
    signIn: { label: 'Sign in', to: '/web/login' },
    drawerCta: { label: 'Contact Us', href: 'tel:96854 31567' },
  },

  home: {
    hero: {
      title: 'Iconic Spa & Wellness Centre',
      ctaLabel: 'Discover our services',
      ctaTo: '/contactus',
      pillImage1: '/assets/images/intro-pill-1.svg',
      pillImage2: '/assets/images/intro-pill-2.svg',
    },
    visitUs: {
      heading: 'Visit Us',
    },
    masonry: {
      card1: {
        heading: 'Wellness',
        text: 'How wellness begins',
      },
      card2: {
        heading: 'Relax',
        text: 'Creating calm moments',
      },
      image1: '/assets/images/masonry-landscape.jpg',
      image2: '/assets/images/masonry-square.jpg',
      card3: {
        text: 'Elevate your relaxation to a whole new level in our spa,\u00a0where every moment is pure bliss',
      },
      card4: {
        text: 'Feel the difference in every touch every smile',
      },
    },
    pricelist: {
      bgImage: '/assets/images/pricelist-bg.webp',
      shapeImage: '/assets/shapes/bold-14-white.svg',
      heading: 'Our Spa Treatments',
      subtitle:
        'Relax with our luxurious spa services and products. Expert care for every skin type and wellness goal.',
      sections: [
        {
          title: '\u273d Massage Services\u00a0',
          items: [
            {
              name: 'Aroma therapy Massage',
              price: 'Rs.1500/-',
              description:
                'Experience our signature aromatherapy oils, designed to enhance relaxation and promote a sense of well-being during your massage session',
              layout: 'line',
              mutedDescription: false,
            },
            {
              name: 'Balanese massage',
              price: 'Rs.1800/-',
              description:
                'A revitalizing deep tissue massage designed to alleviate chronic pain and improve circulation, leaving you feeling rejuvenated.',
              layout: 'right-price',
              mutedDescription: true,
            },
            {
              name: 'Swedish Massage',
              price: 'Rs.1700/',
              description:
                'A soothing massage that combines essential oils and therapeutic techniques to relieve tension and promote relaxation..',
              layout: 'line',
              mutedDescription: true,
            },
          ],
        },
        {
          title: '\u273d Spa Services',
          items: [
            {
              name: 'Couples Massage',
              price: 'Rs.3000/-',
              description:
                'A calming, full-body massage that eases muscle tension while enhancing your overall sense of peace.',
              layout: 'line',
              mutedDescription: true,
            },
            {
              name: 'Thai Massage',
              price: 'Rs.3000/-',
              description:
                'Thai massage has many benefits for the individuals. It uses the gentle pressure on energy lines and the yoga -like stretching to relax the whole body on a deeper level.',
              layout: 'line',
              mutedDescription: true,
            },
          ],
        },
      ],
    },
    featuresWall: {
      shapeImage: '/assets/shapes/bold-14-flip.svg',
      heading: 'Unveil Our Exclusive Treatments',
      lead: 'Where every detail is design to give you a unique and luxurious experience. step into a world of ultimate relaxation and care..',
      items: [
        {
          image: '/assets/images/treatment-oils.jpg',
          title: 'Natural Essential Oils',
          description:
            'Revitalize your body and mind with our range of organic, therapeutic oils designed for relaxation and rejuvenation.',
        },
        {
          image: '/assets/images/treatment-spa.jpg',
          title: 'Premium Spa Collection',
          description:
            'Discover our indulgent spa menu, featuring soothing treatments and restorative rituals designed to leave you feeling refreshed, balanced, and renewed.',
        },
        {
          image: '/assets/images/treatment-atmosphere.webp',
          title: 'Relaxing Atmosphere',
          description:
            'Experience tranquility with our exclusive range of herbal teas, crafted to enhance relaxation and well-being.',
        },
      ],
    },
    imageFrame: {
      shapeImage: '/assets/shapes/bold-13-dark.svg',
      image: '/assets/images/service-highlight.jpg',
      heading: 'Service highlight',
      lead: 'Step into a serene space where soft lighting, calming scents, and expert care create the perfect escape from everyday stress and tension.',
    },
    cta: {
      lines: ['Wellness without', 'balance is incomplete'],
      lead: 'Join us and indulge in the ultimate self-care experience.',
    },
  },

  contact: {
    heading: 'Contact us',
    lead: 'Contact us about anything related to our company or services.',
    asideImage: '/assets/images/contactus-aside.webp',
    shapeImage: '/assets/shapes/connections-14-dark.svg',
    responseNote: 'We typically respond within 1-2 business days.',
    submitLabel: 'Send Message',
  },

  thankYou: {
    heading: 'Thank You!',
    line1: 'Your message has been sent.',
    line2: 'We will get back to you shortly.',
    linkLabel: 'Go to Homepage',
  },

  privacy: {
    heading: 'Privacy Policy',
    bannerImage: '/assets/images/privacy-banner.jpg',
  },

  footer: {
    popularServicesTitle: 'Popular Services',
    popularServicesLinks: [
      { label: 'Home', to: '/' },
      { label: 'About us', to: '#' },
      { label: 'Treatments', to: '#' },
      { label: 'Services', to: '#' },
      { label: 'Policies', to: '#' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Contact us', to: '/contactus' },
    ],
    aboutTitle: 'About us',
    aboutParagraph1:
      'We are a team of caring professionals dedicated to restoring balance, beauty, and well-being. Our spa treatments are designed to relax the body, refresh the mind, and support healthy skin.',
    aboutParagraph2:
      'Our services are tailored for guests seeking relaxation, rejuvenation, and personalized care.',
    connectTitle: 'Connect with us',
  },

  searchablePages: [
    {
      title: 'Home',
      url: '/',
      content:
        'Iconic Spa & Wellness Centre Discover our services Visit Us Visit us: Shop no.109,The Zodiac Mall, 1st Floor, Scheme no. 140, Indore. Or Call Us To Book Your Slot- 96854 31567. Wellness How wellness begins Relax Creating calm moments Elevate your relaxation to a whole new level in our spa, where every moment is pure bliss Feel the difference in every touch every smile Our Spa Treatments Relax with our luxurious spa services and products. Expert care for every skin type and wellness goal. Massage Services Aroma therapy Massage Rs.1500/- Balanese massage Rs.1800/- Swedish Massage Rs.1700/ Spa Services Couples Massage Rs.3000/- Thai Massage Rs.3000/- Unveil Our Exclusive Treatments Natural Essential Oils Premium Spa Collection Relaxing Atmosphere Service highlight Wellness without balance is incomplete',
    },
    {
      title: 'Contact us',
      url: '/contactus',
      content:
        'Contact us about anything related to our company or services. Name Phone Number Email Subject Message We typically respond within 1-2 business days. Send Message Visit us: Shop no.109 the zodiac mall 1st floor scheme no. 140 , Indore',
    },
    {
      title: 'Privacy Policy',
      url: '/privacy',
      content: 'Privacy Policy Iconic wellness Centre',
    },
  ],
};
