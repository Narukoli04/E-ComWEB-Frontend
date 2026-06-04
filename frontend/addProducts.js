const products = [
  {
    name: "Wireless Headphones",
    description: "High-quality wireless headphones with noise cancellation",
    price: 99.99,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    name: "Smart Watch",
    description: "Fitness tracking smart watch with heart rate monitor",
    price: 199.99,
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    name: "Laptop Stand",
    description: "Ergonomic aluminum laptop stand",
    price: 49.99,
    imageUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500"
  },
  {
    name: "USB-C Hub",
    description: "Multi-port USB-C hub with HDMI",
    price: 39.99,
    imageUrl: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500"
  },
  {
    name: "Mechanical Keyboard",
    description: "RGB mechanical gaming keyboard",
    price: 129.99,
    imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"
  },
  {
    name: "Wireless Mouse",
    description: "Ergonomic wireless mouse",
    price: 29.99,
    imageUrl: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"
  }
];

async function addProducts() {
  console.log('Adding products to database...\n');
  
  for (const product of products) {
    try {
      const response = await fetch('http://localhost:8080/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(product)
      });
      
      if (response.ok) {
        console.log(`✓ Added: ${product.name}`);
      } else {
        console.log(`✗ Failed: ${product.name} - Status: ${response.status}`);
      }
    } catch (error) {
      console.log(`✗ Error adding ${product.name}:`, error.message);
    }
  }
  
  console.log('\nDone! Refresh your React app at http://localhost:3000');
}

addProducts();
