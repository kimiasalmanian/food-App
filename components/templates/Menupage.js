import Card from "../modules/Card"
import styles from "./Menupage.module.css"

function Menupage({ data }) {
  return (
    <div className={styles.container} >
    <h2>Menu</h2>
   <div className={styles.subContainer}>
 {
  data.map((food) => (<Card  key={food.id} {...food}/>))
 }
    </div>
    </div>
  )
}

export default Menupage