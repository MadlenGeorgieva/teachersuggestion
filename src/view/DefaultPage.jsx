import LOVE from '../assets/LOVE.mp4'
import styles from './DefaultPage.module.css'
import { useRef, useEffect } from 'react'

export default function DefaultPage(){
    const videoRef = useRef(null)

    useEffect(() => {
        if(videoRef.current){
            videoRef.current.volume = 0.3  // 0 is mute, 1 is max, 0.3 is 30%
        }
    }, [])

    return(
        <div>
            <h1>Welcome fam!</h1>
            <p>This is the default page. Please select a page from the navigation menu.</p>
            <p>You can Discover more about the artists on this website. These two very
                talented artists have a lot to offer, and I hope you enjoy learning about 
                them! On top of everything, they are also a couple, which makes them even 
                more interesting to follow. I hope you enjoy exploring their work and 
                getting to know them better!
            </p>
            <video ref={videoRef} src={LOVE} controls width="600" className={styles.video} />
        </div>
    )
}