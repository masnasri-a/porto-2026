import React from 'react'
import DarkVeil from '../darkveil'
import Header from '../header'
import TextType from '../texttyping'

const HeroSection = () => {
    return (
        <div style={{ width: '100%', height: '600px', position: 'relative' }}>
            <Header />
            <div className="absolute top-1/2 left-1/12 transform text-6xl font-bold z-10 space-y-4">
                <p className='text-neutral-400'>Sup, I'm {" "}
                    <span className="inline-block group relative text-8xl">
                        <span className="text-white font-serif-jp transition-all duration-1000 ease-in-out transform group-hover:-translate-y-2 group-hover:opacity-0">
                            ナスリ{" "}アズラニ
                        </span>
                        <span className="absolute inset-0 left-0 text-white font-sans transition-all duration-300 ease-in-out transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                            Nasri Adzlani
                        </span>
                    </span>
                </p>

                <div className="text-neutral-400">I'm a <TextType
                    text={["Full Stack Developer", "Blockchain Developer", "Data Engineer", "Tech Enthusiast"]}
                    typingSpeed={100}
                    pauseDuration={1500}
                    showCursor
                    cursorCharacter="_"
                    deletingSpeed={50}
                    cursorBlinkDuration={0.5}
                /></div>
                <p></p>
            <p className="text-lg text-neutral-400 leading-relaxed font-medium overflow-hidden w-1/2">
                Passionately creating innovative digital experiences rooted in user needs — always learning and improving as an engineer.
            </p>
            </div>
            <DarkVeil
                hueShift={0}
                noiseIntensity={0}
                scanlineIntensity={0}
                speed={0.5}
                scanlineFrequency={0}
                warpAmount={0}
            />
        </div>
    )
}

export default HeroSection