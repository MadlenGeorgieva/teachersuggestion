import { useState } from "react"
import styles from './PageTwo.module.css'
import DD1 from '../assets/DD1.jpg'
import DD2 from '../assets/DD2.jpg'
import DD3 from '../assets/DD3.jpg'
import DD4 from '../assets/DD4.jpg'

export default function PageTwo(){
    const [current, setCurrent] = useState(0)
    const images = [DD1, DD2, DD3, DD4]

    const prev = () => setCurrent((current - 1 + images.length) % images.length)
    const next = () => setCurrent((current + 1) % images.length)

    return(
        <div className="Damiano">
            <h1>Damiano David</h1>
            <p>Damiano David is an Italian singer and songwriter 
                best known as the charismatic frontman of the rock band Måneskin.
                Born in Rome in 1999, he rose to international fame after the band 
                won the Eurovision Song Contest with their explosive performance of
                "Zitti e buoni," bringing a modern, rebellious edge back to mainstream
                rock. Damiano is recognized for his powerful, raspy vocals, magnetic 
                stage presence, and bold fashion choices that challenge traditional 
                gender norms. Beyond his image, he often speaks openly about freedom of
                expression, individuality, and self-acceptance, which has made him an 
                inspiring figure for many young fans around the world.
            </p>

            <div className={styles.gallery}>
                <img
                    src={images[current]}
                    alt="Damiano David"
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