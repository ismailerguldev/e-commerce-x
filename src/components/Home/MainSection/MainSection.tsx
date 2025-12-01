import styles from "@/core/styles/Home/MainSectionStyles.module.scss"
import { HeroSectionStrings } from "@/core/constants/strings"
import Scene from "../../Scene"

const MainSection = () => {
    return (
        <section aria-label="Main Intro" className={`${styles.hero} bg-linear-to-b via-slate-300 dark:via-slate-950 from-background to-background`}>
            <div>
                <h2>
                    {HeroSectionStrings.You} <br />
                    {HeroSectionStrings.Found} <br />
                    {HeroSectionStrings.A} <span className="text-slate-500 dark:text-amber-400">{HeroSectionStrings.Treasure}</span>
                </h2>
                <p>{HeroSectionStrings.SloganP}</p>
            </div>
            <div>
                <Scene src="/3dmodels/model1.glb" scale={7} isThree />
            </div>
        </section>
    )
}

export default MainSection