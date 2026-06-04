const axios = require('axios');

const impressiveProducts = [
  {
    name: "Apple iPhone 15 Pro Max",
    description: "Experience the pinnacle of smartphone technology with the A17 Pro chip, titanium design, and revolutionary camera system. Features a stunning 6.7-inch Super Retina XDR display, advanced computational photography, and all-day battery life. Perfect for professionals and tech enthusiasts.",
    price: 1199.99,
    imageUrl: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80"
  },
  {
    name: "Sony WH-1000XM5 Headphones",
    description: "Industry-leading noise cancellation meets premium sound quality. These wireless headphones feature 30-hour battery life, crystal-clear call quality with 8 microphones, and luxurious comfort for all-day wear. Multipoint connection lets you switch between devices seamlessly.",
    price: 399.99,
    imageUrl: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&q=80"
  },
  {
    name: "MacBook Pro 16-inch M3 Max",
    description: "Unleash your creativity with Apple's most powerful laptop. M3 Max chip delivers unmatched performance for video editing, 3D rendering, and software development. Stunning Liquid Retina XDR display, up to 22 hours battery life, and a sleek space black finish.",
    price: 3499.99,
    imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80"
  },
  {
    name: "Samsung 55\" OLED 4K Smart TV",
    description: "Immerse yourself in breathtaking picture quality with true-to-life colors and deep blacks. Neural Quantum Processor 4K upscales content automatically, while Dolby Atmos creates cinema-quality sound. Built-in gaming features with 120Hz refresh rate for ultra-smooth gameplay.",
    price: 1799.99,
    imageUrl: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&q=80"
  },
  {
    name: "DJI Air 3 Drone",
    description: "Capture stunning aerial footage with dual-camera system featuring 48MP wide and medium telephoto lenses. Omnidirectional obstacle sensing ensures safe flight, while 46-minute flight time lets you explore without limits. Perfect for content creators and photography enthusiasts.",
    price: 1099.99,
    imageUrl: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&q=80"
  },
  {
    name: "Canon EOS R6 Mark II Camera",
    description: "Professional-grade mirrorless camera with 24.2MP full-frame sensor and lightning-fast autofocus. Shoot 4K 60fps video with incredible detail, capture fast action at 40fps burst mode. In-body image stabilization ensures sharp handheld shots. Perfect for professionals and serious hobbyists.",
    price: 2499.99,
    imageUrl: "https://images.unsplash.com/photo-1606980395096-ee76fda20526?w=600&q=80"
  },
  {
    name: "iPad Pro 12.9\" M2 Chip",
    description: "Ultimate tablet experience powered by M2 chip. Gorgeous Liquid Retina XDR display with ProMotion technology, support for Apple Pencil hover, and all-day battery life. Transform it into a laptop replacement with Magic Keyboard. Perfect for artists and professionals.",
    price: 1099.99,
    imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80"
  },
  {
    name: "Bose QuietComfort Earbuds II",
    description: "Personalized noise cancellation adapts to your ears for superior comfort and sound quality. CustomTune technology optimizes audio performance, while 6-hour battery life (24 hours with case) keeps you listening all day. Sweat and weather-resistant design for active lifestyles.",
    price: 299.99,
    imageUrl: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80"
  },
  {
    name: "Logitech MX Master 3S Mouse",
    description: "Precision-engineered wireless mouse designed for professionals. 8K DPI sensor works on any surface including glass, ultra-quiet clicks reduce noise by 90%, and MagSpeed scrolling lets you fly through documents. Multi-device connectivity switches between 3 computers seamlessly.",
    price: 99.99,
    imageUrl: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80"
  },
  {
    name: "Nintendo Switch OLED",
    description: "Enhanced gaming experience with vibrant 7-inch OLED screen, enhanced audio, and wide adjustable stand. Play at home or on-the-go with this versatile console. Includes 64GB internal storage and enhanced Joy-Con controllers. Perfect for family entertainment and gaming enthusiasts.",
    price: 349.99,
    imageUrl: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=600&q=80"
  },
  {
    name: "Apple Watch Series 9",
    description: "Your ultimate health and fitness companion with advanced sensors for heart rate, blood oxygen, ECG, and sleep tracking. Always-on Retina display, carbon neutral options, and seamless integration with iPhone. Track workouts, receive notifications, and stay connected on the go.",
    price: 429.99,
    imageUrl: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=600&q=80"
  },
  {
    name: "Samsung Galaxy Tab S9 Ultra",
    description: "Massive 14.6-inch Dynamic AMOLED display delivers stunning visuals for work and entertainment. Snapdragon 8 Gen 2 processor handles demanding apps with ease. Includes S Pen for precise note-taking and creative work. Water-resistant design and all-day battery life.",
    price: 1199.99,
    imageUrl: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&q=80"
  },
  {
    name: "GoPro HERO12 Black",
    description: "Ultimate action camera with 5.3K60 video, HyperSmooth 6.0 stabilization, and waterproof design to 33ft. HDR video captures stunning detail in any lighting. TimeWarp 3.0 creates mesmerizing time-lapse videos. Perfect for adventurers and content creators capturing life's exciting moments.",
    price: 449.99,
    imageUrl: "https://images.unsplash.com/photo-1585647347384-2593bc35786b?w=600&q=80"
  },
  {
    name: "Razer BlackWidow V4 Pro Keyboard",
    description: "Premium mechanical gaming keyboard with Razer Green switches, per-key RGB lighting, and programmable macro keys. Command dial and dedicated media controls provide instant access to settings. Magnetic plush leatherette wrist rest ensures comfort during extended gaming sessions.",
    price: 229.99,
    imageUrl: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=600&q=80"
  },
  {
    name: "Anker PowerCore 20K Power Bank",
    description: "High-capacity portable charger with 20,000mAh battery charges iPhone 13 up to 4 times. PowerIQ 3.0 technology provides optimized charging for all devices. Dual USB-C and USB-A ports charge multiple devices simultaneously. Compact design perfect for travel and daily commutes.",
    price: 59.99,
    imageUrl: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80"
  },
  {
    name: "Herman Miller Aeron Chair",
    description: "Iconic ergonomic office chair designed by legendary designers. PostureFit SL lumbar support promotes healthy spine alignment, breathable pellicle mesh keeps you cool, and fully adjustable arms, seat, and recline customize comfort. Investment in your health and productivity.",
    price: 1545.99,
    imageUrl: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600&q=80"
  },
  {
    name: "LG 34\" UltraWide Monitor",
    description: "Immersive 34-inch curved QHD display with 21:9 aspect ratio perfect for multitasking and content creation. HDR10 support and sRGB 99% color accuracy ensure stunning visuals. USB-C connectivity with 90W power delivery charges your laptop while you work. FreeSync Premium for smooth gaming.",
    price: 799.99,
    imageUrl: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80"
  },
  {
    name: "Dyson V15 Detect Cordless Vacuum",
    description: "Intelligent cleaning with laser detection reveals microscopic dust. Advanced filtration captures 99.99% of particles, while powerful suction deep cleans carpets and hard floors. LCD screen shows real-time particle count and battery status. Up to 60 minutes of fade-free power.",
    price: 749.99,
    imageUrl: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=600&q=80"
  },
  {
    name: "Sonos Arc Soundbar",
    description: "Premium smart soundbar with Dolby Atmos creates immersive 3D audio that flows around you. 11 high-performance drivers produce crystal-clear dialogue and deep bass. Works with Alexa and Google Assistant. Seamlessly integrates with other Sonos speakers for whole-home audio.",
    price: 899.99,
    imageUrl: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&q=80"
  },
  {
    name: "Ring Video Doorbell Pro 2",
    description: "Advanced home security with 1536p HD+ video, 3D Motion Detection, and color night vision. Bird's Eye View shows movement patterns around your home. Two-way talk with noise cancellation lets you communicate clearly. Works with Alexa for voice announcements and easy control.",
    price: 249.99,
    imageUrl: "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&q=80"
  }
];

async function addImpressiveProducts() {
  console.log('🚀 Adding impressive products to your store...\n');
  
  let successCount = 0;
  let errorCount = 0;
  
  for (const product of impressiveProducts) {
    try {
      const response = await axios.post('http://localhost:8080/api/products', product, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      successCount++;
      console.log(`✅ Added: ${product.name} - $${product.price}`);
    } catch (error) {
      errorCount++;
      console.log(`❌ Failed: ${product.name} - ${error.response?.status || error.message}`);
    }
  }
  
  console.log('\n' + '='.repeat(60));
  console.log(`🎉 Successfully added ${successCount} products!`);
  if (errorCount > 0) {
    console.log(`⚠️  Failed to add ${errorCount} products`);
  }
  console.log('='.repeat(60));
  console.log('\n💡 Next steps:');
  console.log('   1. Go to http://localhost:3000');
  console.log('   2. Press Ctrl+Shift+R (hard refresh)');
  console.log('   3. Enjoy your impressive product catalog! 🛍️\n');
}

addImpressiveProducts();
