import React from 'react'

const GALLERY_IMAGES = [
  'https://www.bjulity.com/cdn/shop/files/BJULITY-Wimpernschulung-Lashcoaching-Basic.jpg?v=1699211367',
  'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800&auto=format&fit=crop',
  'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRQ66xb_56N2GAQnkcyXlYHd7J4n3puVRln8-wyOhSSJ1Z-wM7L',
  'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRVwAZ-mOvTob5SMtgunBmKlQvOWCcavLV9WLoWiXXhQDoO8DQr',
  'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=800&auto=format&fit=crop',
]

export default function Gallery() {
  return (
    <section className="gallery container" aria-label="Галерея работ салона">
      <h2 style={{ textAlign: 'center', marginBottom: 12, }}>Наши работы</h2>
      
      <div className="gallery-grid" role="grid">
        {GALLERY_IMAGES.map((imageUrl, index) => (
          <div key={index} role="gridcell">
            <img 
              src={imageUrl} 
              alt={`Примеры наших работ в салоне Delote Beauty, фото ${index + 1}`}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
