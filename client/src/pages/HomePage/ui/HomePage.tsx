import { Header } from "@/widgets/Header";
import { Main } from "@/widgets/Main";
import { Footer } from "@/widgets/Footer";
import styles from "./homePage.module.css"

export function HomePage() {

    return (
        <div className={styles.homePage}>
            <Header/>
            <Main/>
            <Footer/>
        </div>
    );
}
