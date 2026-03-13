import { Header } from "@/widgets/Header/inedx";
import { Main } from "@/widgets/Main";
import styles from "./homePage.module.css"

export function HomePage() {

    return (
        <div className={styles.homePage}>
            <Header/>
            <Main/>
        </div>
    );
}
