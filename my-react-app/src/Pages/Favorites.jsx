import styles from '../Fav-css/Favorites.module.css'
import product1 from "../assets/minge-tenis.jpg";
import product2 from "../assets/laptop.jpg";
import { useState } from 'react'

function Favorites(){
    const [products, stateProduct] = useState(
            [{
                img: product1,
                name: "Minge de tenis",
                quantity: 1,
                price: {
                    dollars: 3,
                    cents: 2,
                },
                priceQuantity:{
                    dollars: 3,
                    cents: 2,
                },
            }, 
            {
                img: product2,
                name: "Laptop",
                quantity: 1,
                price: {
                    dollars: 1000,
                    cents: 74,
                },
                priceQuantity:{
                    dollars: 1000,
                    cents: 74,
                },
            }]);

    function removeProduct(index){
        return stateProduct(p => p.filter((_, i) => index !== i));
    }

    function displayCart(){
        return products.map((product, index) => <li key={index} className={styles["product-element"]}>
            <div className={styles["prouct-left"]}>
                <img className={styles["product-img"]} src={product.img}></img>
                <h3 className={styles["product-name"]}>{product.name}</h3>
            </div>
            <div className={styles["prouct-right"]}>
                <h3 className={styles["product-price"]}>{product.priceQuantity.dollars}<sup><small>{product.priceQuantity.cents.toString().padStart(2,"0")}</small></sup>$</h3>    
                <button className={styles["remove-button"]} onClick={() => removeProduct(index)}>Remove</button>
            </div>
        </li>)
    }

    return(
        <>
            <div className={styles["container-fav"]}>
                <div className={styles.products}>
                    <h1 className={styles.title}>My favorites</h1>
                    <hr/>
                    <ul className={styles["products-container"]}>
                        {displayCart()}
                    </ul>
                </div>
            </div>
        </>
    );
}

export default Favorites;