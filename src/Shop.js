import React from 'react';
import tob from "./tob.jpg"
import image1 from "./image1.jpg"
import tobaccoPic from "./tobaccoPic.jpg"
import bac from "./bac.jpg"
import baco from "./baco.jpg"
import co from "./co.jpg"
import o from "./o.jpg"
import tobac from "./tobac.jpg"
import teri from "./teri.jpg"

function Shop() {
  const products = [
    { 
      id: 1, 
      name: 'Premium Cigars', 
      description: 'Smooth tobacco blend for relaxation.', 
      price: 6.99, 
      image: teri
    },
    { 
      id: 2, 
      name: 'Pipe Tobacco', 
      description: 'Aged blend with rich, earthy notes.',
      price: 5.99, 
      image: tob
    },
    { id: 3, 
      name: 'Herbal Cigarettes', 
      description: 'Nicotine-free tobacco alternative.', 
      price: 6.99, 
 
      image: tobaccoPic
    },
    { id: 4, 
      name: 'Chewing Tobacco', 
      description: 'Long-cut tobacco for traditional use.',
      price: 5.99,  
      image: o
    },
    { id: 5, 
      name: 'Snuff Tobacco', description: 
      'Fine-ground tobacco for nasal use.', 
      price: 5.99,
      image: co
    },
    { id: 6, 
      name: 'Cigarillos', 
      description: 'Mini cigars with mild tobacco flavor.',
      price: 5.98,
      image: image1
    },
    { id: 7, 
      name: 'Rolling Tobacco', 
      description: 'Loose tobacco for custom cigarettes.',
      price: 5.98,  
      image: tobac
    },
    { id: 8,
      name: 'Vape Tobacco', 
      description: 'E-liquid with tobacco essence.',
      price: 5.99,  
      image: bac
    },
    { id: 9, 
      name: 'Hookah Tobacco', 
      description: 'Flavored tobacco for shisha sessions.', 
      price: 5.99,  
      image: baco
    }
  ];

  const addToCart = (product) => {
    alert(`Added ${product.name} to cart!`);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1 className=''>Our Tobacco Products</h1>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gridTemplateRows: 'repeat(3, auto)',
        gap: '20px',
        maxWidth: '1200px',
        margin: '0 auto',
        '@media (max-width: 768px)': {
          gridTemplateColumns: 'repeat(2, 1fr)',
        },
        '@media (max-width: 480px)': {
          gridTemplateColumns: '1fr',
        }
      }}>
        {products.map(p => (
          <div key={p.id} style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '15px',
            textAlign: 'center',
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
            backgroundColor: '#fff',
            transition: 'transform 0.2s',
            ':hover': { transform: 'scale(1.05)' }
          }}>
            <img 
              src={p.image} 
              alt={p.name} 
              style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '4px' }} 
            />
            <h3 style={{ margin: '10px 0', fontSize: '18px' }}>{p.name}</h3>
            <p style={{ fontSize: '14px', color: '#666', margin: '5px 0' }}>{p.description}</p>
            <p style={{ fontSize: '16px', fontWeight: 'bold', color: '#333' }}>${p.price}</p>
            <button 
              onClick={() => addToCart(p)} 
              style={{
                backgroundColor: '#28a745',
                color: '#fff',
                border: 'none',
                padding: '10px 15px',
                borderRadius: '4px',
                cursor: 'pointer',
                marginTop: '10px'
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shop;