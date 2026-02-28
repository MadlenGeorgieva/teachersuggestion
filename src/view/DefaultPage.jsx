import couple1 from '../assets/couple1.jpg'
import couple2 from '../assets/couple2.jpg'
import couple3 from '../assets/couple3.jpg'
import couple4 from '../assets/couple4.jpg'
import styles from './DefaultPage.module.css'
import { useState } from 'react'

export default function DefaultPage(){
    const [current, setCurrent] = useState(0)
        const images = [couple1, couple2, couple3, couple4]
    
        const prev = () => setCurrent((current - 1 + images.length) % images.length)
        const next = () => setCurrent((current + 1) % images.length)

    return(
        <div>
            <h1>Welcome fam!</h1>
            <p>This is the default page. Please select a page from the navigation menu.</p>
            <p>You can Discover more about the artists on this website. These two very
                talented artists have a lot to offer, and I hope you enjoy learning about 
                them!On top of everything, they are also a couple, which makes them even 
                more interesting to follow. I hope you enjoy exploring their work and 
                getting to know them better!
            </p>
        <div className={styles.gallery}>
                        <img
                            src={images[current]}
                            alt="Couple"
                            className={styles.galleryImage}
                        />
        
                        <button onClick={prev} className={`${styles.arrowBtn} ${styles.prevBtn}`}>‹</button>
                        <button onClick={next} className={`${styles.arrowBtn} ${styles.nextBtn}`}>›</button>
        
                        <div className={styles.dots}>
                            {images.map((_, i) => (
                                <span
                                    key={i}
                                    onClick={() => setCurrent(i)}
                                    className={`${styles.dot} ${i === current ? styles.activeDot : ''}`}
                                />
                            ))}
                        </div>
                    </div>
        </div>
    )
}