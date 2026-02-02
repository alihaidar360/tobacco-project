import image1 from "./image1.jpg"
import co from "./co.jpg"
import tobaccoPic from "./tobaccoPic.jpg"
import tob from "./tob.jpg"
import o from "./o.jpg"
import bac from "./bac.jpg"
import baco from "./baco.jpg"
import teri from "./teri.jpg"


export default function Home() {
  const products = [
    {
      id: 1,
      name: 'Premium Havana Cigar',
      description: 'Hand-rolled Cuban-style cigar with rich, earthy flavors.',
      image: teri
    },
    {
      id: 2,
      name: 'Classic Cigarette Pack',
      description: 'Smooth blend of tobacco for everyday enjoyment.',
      image:tobaccoPic
    },
    {
      id: 3,
      name: 'Aromatic Pipe Tobacco',
      description: 'Fragrant mix perfect for pipe smoking enthusiasts.',
      image:co
    },
    {
      id: 4,
      name: 'Chewing Tobacco',
      description: 'Long-lasting chew with a bold, minty twist.',
      image:o
    },
    {
      id: 5,
      name: 'Vintage Cigarillo Box',
      
      description: 'Mini cigars for a quick, flavorful smoke.',
      image:bac
    },
    {
      id: 6,
      name: 'Herbal Cigarette Alternative',
      description: 'Tobacco-free option with herbal blends.',
      image: image1
    },
    {
      id: 7,
      name: 'Luxury Tobacco Blend',
    
      description: 'Exclusive mix of aged leaves for connoisseurs.',
      image: tob
    },
    {
      id: 8,
      name: 'Snuff Powder Jar',
    
      description: 'Fine-ground snuff for nasal use.',
     image: co

    },
    {
      id: 9,
      name: 'Menthol Cigarette',
    
      description: 'Cool menthol flavor in a full carton.',
      image:baco
    }
  ];
  return (
    <div className="page">

      <div className="section">
        <h2>Supplying Trusted Products to Serious Partners</h2>
        <p>
          ALtobacco operates with a long-term mindset, focusing on disciplined trade,
          consistent standards, and professional cooperation across markets.
        </p>
      </div>

      {/* HERITAGE */}
      <div className="section">
        <h2>Built on Experience</h2>
        <p>
          Our operations are shaped by years of hands-on involvement, structured processes,
          and relationships developed through reliability rather than promotion.
        </p>
        <p>
          We believe strong businesses grow quietly, supported by clarity, patience,
          and responsibility.
        </p>
      </div>

      {/* PRODUCTS */}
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
             <p style={{ fontSize: '16px', fontWeight: 'bold', color: '#333' }}></p>
           </div>
         ))}
       </div>
     </div> 
      {/* PRINCIPLES */}
      <div className="section">
        <h2>Our Business Principles</h2>
        <p>
          Reliability, transparency, controlled operations, and respect for long-term
          partnerships define how we operate.
        </p>
      </div>
   </div>
  )
};
