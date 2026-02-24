// src/data/productData.js
export const productData = {
  breadcrumbs: [
    { label: "Home", href: "#" },
    { label: "Electronics", href: "#" },
    { label: "Apple", href: "#" },
    { label: "iPhone 16", href: null }, // current page
  ],

  product: {
    title: "Apple iPhone 16 (128 GB / White)",
    rating: 4.5,
    ratingsCount: 4,
    reviewsCount: 1,

    price: 779.0,
    compareAtPrice: 820.0,
    saveLabel: "SAVE 5%",

    stockLeftText: "There are just 8 left in stock, so please act immediately.",
    stockBadge: "Urgent",
    stockProgressPercent: 15,

    sku: "iPhone-16-128-WHT",
    weight: "170g",

    deliveryTitle: "Free Delivery",
    deliverySubtitle: "Delivered within 2-3 business days.",

    description: {
      paragraph:
        "The iPhone 16 features a stunning design and a powerful A18 chip that delivers exceptional performance. Capture incredible photos and videos with the advanced dual-camera system, and enjoy all-day battery life on the beautiful Super Retina XDR display.",
      bullets: [
        "Dynamic Island bubbles up alerts and Live Activities.",
        "Powerful A18 Bionic chip with 5-core GPU.",
        "Advanced dual-camera system with 48MP Main.",
        "Next-generation portraits with Focus and Depth Control.",
        "Durable design with Ceramic Shield.",
      ],
    },

    images: [
      {
        id: "img-1",
        src: "/image/product1.png",
        alt: "iPhone 16 White Front View",
        dataAlt: "Main front view of white iPhone 16",
        isMain: true,
      },
      {
        id: "thumb-1",
        src: "/image/newproduct4.png",
        alt: "Thumbnail 1",
        dataAlt: "Main view thumbnail",
      },
      {
        id: "thumb-2",
        src: "/image/newproduct3.png",
        alt: "Thumbnail 2",
        dataAlt: "Back view of white iPhone",
      },
      {
        id: "thumb-3",
        src: "/image/newproduct2.png",
        alt: "Thumbnail 3",
        dataAlt: "Side profile showing titanium frame",
      },
      {
        id: "thumb-4",
        src: "/image/newproduct1.png",
        dataAlt: "Close up of camera module",
       
      },
      {
        id: "thumb-5",
        src: "/image/product2.png",
        dataAlt: "Close up of camera modul",
        
      },
      {
        id: "thumb-6",
        src: "/image/product3.png",
        dataAlt: "Close up of camera modu",
        
      },
    ],

    socialLinks: [
      { id: "facebook", href: "#", type: "facebook" },
      { id: "twitter", href: "#", type: "twitter" },
      { id: "share", href: "#", type: "share" },
    ],
  },
};