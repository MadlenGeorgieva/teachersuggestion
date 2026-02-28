import { useState } from "react"
import styles from './PageOne.module.css'
import DC1 from '../assets/DC1.png'
import DC2 from '../assets/DC2.jpg'
import DC3 from '../assets/DC3.jpg'
import DC4 from '../assets/DC4.jpg'

export default function PageOne(){
    const [current, setCurrent] = useState(0)
    const images = [DC1, DC2, DC3, DC4]

    const prev = () => setCurrent((current - 1 + images.length) % images.length)
    const next = () => setCurrent((current + 1) % images.length)

    return(
        <div>
            <h1>Dove Cameron</h1>
            <p>Dove Cameron is an American actress and singer. 
                She is best known for her roles in the Disney Channel series 
                "Liv and Maddie" and the "Descendants" film series. Cameron has 
                also released music as a solo artist, showcasing her vocal talents.
                With her versatile acting skills and captivating performances,
                she has garnered a large fan base and continues to make waves in
                the entertainment industry.
            </p>
            
            <div className={styles.gallery}>
                <img
                    src={images[current]}
                    alt="Dove Cameron"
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
            <br />
        </div>
    )
}