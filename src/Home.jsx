import image1 from "./image1.jpg"
import co from "./co.jpg"
import tobaccoPic from "./tobaccoPic.jpg"
import tob from "./tob.jpg"
import o from "./o.jpg"
import bac from "./bac.jpg"
import baco from "./baco.jpg"
import teri from "./teri.jpg"

const Home = () => {
  return (
    <div className="home-page">
    
     <img className="home-img" src={o} alt="Image 1" />
     <h1 style={{display: 'flex', color: 'white', justifyContent: 'center', fontFamily:'Cambria, Cochin, Georgia, Times, Times New Roman, serif' }}>A  L  T  O  B  A  C  C  O</h1>
    
    <div className="home-pics">
      <img className="home-pic" src={co} alt="Image 2" />
      <img style={{float:'right'}} className="home-pic" src={bac} alt="Image 2" />
    </div>
    </div>
  )
}

export default Home































// export default function Home() {
//   const products = [
//     {
//       id: 1,
//       name: 'Premium Havana Cigar',
//       description: 'Hand-rolled Cuban-style cigar with rich, earthy flavors.',
//       image: teri
//     },
//     {
//       id: 2,
//       name: 'Classic Cigarette Pack',
//       description: 'Smooth blend of tobacco for everyday enjoyment.',
//       image:tobaccoPic
//     },
//     {
//       id: 3,
//       name: 'Aromatic Pipe Tobacco',
//       description: 'Fragrant mix perfect for pipe smoking enthusiasts.',
//       image:co
//     },
//     {
//       id: 4,
//       name: 'Chewing Tobacco',
//       description: 'Long-lasting chew with a bold, minty twist.',
//       image:o
//     },
//     {
//       id: 5,
//       name: 'Vintage Cigarillo Box',
      
//       description: 'Mini cigars for a quick, flavorful smoke.',
//       image:bac
//     },
//     {
//       id: 6,
//       name: 'Herbal Cigarette Alternative',
//       description: 'Tobacco-free option with herbal blends.',
//       image: image1
//     },
//     {
//       id: 7,
//       name: 'Luxury Tobacco Blend',
    
//       description: 'Exclusive mix of aged leaves for connoisseurs.',
//       image: tob
//     },
//     {
//       id: 8,
//       name: 'Snuff Powder Jar',
    
//       description: 'Fine-ground snuff for nasal use.',
//      image: co

//     },
//     {
//       id: 9,
//       name: 'Menthol Cigarette',
    
//       description: 'Cool menthol flavor in a full carton.',
//       image:baco
//     }
//   ];
//   return (
//     <div className="page">
//      <div className="section">
//         <h2>Supplying Trusted Products to Serious Partners</h2>
//         <p>
//           ALtobacco operates with a long-term mindset, focusing on disciplined trade,
//           consistent standards, and professional cooperation across markets.
//         </p>
//       </div>
    
//        <div className="section">
//         <h2>Built on Experience</h2>
//         <p>
//           Our operations are shaped by years of hands-on involvement, structured processes,
//           and relationships developed through reliability rather than promotion.
//         </p>
//         <p>
//           We believe strong businesses grow quietly, supported by clarity, patience,
//           and responsibility.
//         </p>
//       </div>

    
//  <div style={{ padding: '20px' }}>
//         <h1>Our Tobacco Products</h1>
//        <div style={{
//           display : "grid",
//           gridTemplateRows: 'repeat(3, auto)',
//           gridTemplateColumns: 'repeat(3, auto)',
//           gap: '20px',
//           // maxWidth: '1200px',
//           margin: '0 auto',  
//          '@media (max-width: 768px)': {
//           gridTemplateColumns: 'repeat(2, 1fr)',
//           }, 
//          '@media (max-width: 480px)': {
//           gridTemplateColumns: '1fr',
//           } 
//        }}>
//          {products.map(p => (
//            <div key={p.id} style={{
//             height:'300px',
//              border: '1px solid #e3c3c3',
//              borderRadius: '8px',
//              padding: '15px',
//              justifyContent: 'center',
//              boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
//              backgroundColor: '#fff',
             
//            }}>
//              <img 
//                src={p.image} 
//                alt={p.name} 
//                style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '4px' }} 
//              />
//              <h3 style={{ margin: '10px 0', fontSize: '18px' }}>{p.name}</h3>
//              <p style={{ fontSize: '14px', color: '#666', margin: '5px 0' }}>{p.description}</p>
//              <p style={{ fontSize: '16px', fontWeight: 'bold', color: '#333' }}></p>
//            </div>
//          ))}
//        </div>
//      </div> 

//        <div className="section">
//         <h2>Our Business Principles</h2>
//         <p>
//           Reliability, transparency, controlled operations, and respect for long-term
//           partnerships define how we operate.
//         </p>
//       </div>    
//    </div>
//   )
// };
