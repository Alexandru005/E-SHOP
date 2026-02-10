import styles from '../Cart-page-css/Cart.module.css'
import product1 from "../assets/minge-tenis.jpg";
import product2 from "../assets/laptop.jpg";
import { useState, useEffect} from 'react'

function Cart(){

    const codePromo = "PIT10";
    const [getPromo, setGetPromo] = useState(false);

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

    const [command, stateCommand] = useState(
        {
           productsCost:{
            dollars: 0,
            cents: 0,
           }, 
           deliveryCost:{
            dollars: 0,
            cents: 0,
           },
           totalCost:{
            dollars: 0,
            cents: 0,
           }
        });

    useEffect(() => {
        totalPrice();
    }, [products]);

    function totalPrice() {
        const priceProductsCents = products.reduce((acc, product) =>{
            return acc + (product.price.cents + product.price.dollars * 100) * product.quantity;
        }, 0);

        let deliveryDollars = 0;
        let deliveryCents = 0;

        if(products.length !== 0) {
            deliveryDollars = 12;
            deliveryCents = 99;
        }

        const priceDeliveryCents = deliveryCents + deliveryDollars * 100;
        const priceTotalCents = priceDeliveryCents + priceProductsCents;

        let centsPrice = priceTotalCents % 100;
        let dollarsPrice = Math.floor(priceTotalCents / 100);
        const centsPriceProducts = priceProductsCents % 100;
        const dollarsPriceProducts =Math.floor(priceProductsCents / 100);

        if(getPromo === true){
            const discount = Math.floor(priceTotalCents * 10 / 100);
            const finalPriceCents = priceTotalCents - discount;

            centsPrice = finalPriceCents % 100;
            dollarsPrice = Math.floor(finalPriceCents / 100);

            const discoutnCents = discount % 100;
            const discoutnDollars = Math.floor(discount / 100);

            const discountHTML = document.getElementById("discount");
            discountHTML.innerHTML = `Discount: ${discoutnDollars}<sup><small>${discoutnCents.toString().padStart(2, "0")}</small></sup>$`;
        }
 
        stateCommand(c => ({...c,  
        productsCost:{
            dollars: dollarsPriceProducts,
            cents: centsPriceProducts,
           },
        deliveryCost:{
            dollars: deliveryDollars,
            cents: deliveryCents,
           },
        totalCost:{
            dollars: dollarsPrice,
            cents: centsPrice,
           }
    }));
    }

    function addQuantity(index) {
        stateProduct(p =>
            p.map((product, i) => {
                if (i === index) {
                    const newQuantity = product.quantity + 1;
                    return {
                        ...product,
                        quantity: newQuantity,
                        priceQuantity: {
                            dollars: product.price.dollars * newQuantity + Math.floor((product.price.cents * newQuantity) / 100),
                            cents: (product.price.cents * newQuantity) % 100,
                        }
                    }
                }
                return product;
            })
        );
    }

    function reduceQuantity(index) {
        stateProduct(p =>
            p.map((product, i) => {
                if (i === index) {
                    if (product.quantity === 1) return product;
                    const newQuantity = product.quantity - 1;
                    return {
                        ...product,
                        quantity: newQuantity,
                        priceQuantity: {
                            dollars: product.price.dollars * newQuantity + Math.floor((product.price.cents * newQuantity) / 100),
                            cents: (product.price.cents * newQuantity) % 100,
                        }
                    }
                }
                return product;
            })
        );
    }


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
                <h3 className={styles["product-quantity"]}>
                    <button className={styles["decrease-button"]} onClick={() => reduceQuantity(index)}>-</button>
                        <span className={styles["product-quantity-value"]}>{product.quantity}</span>
                    <button className={styles["add-button"]} onClick={() => addQuantity(index)}>+</button>
                </h3>
                <button className={styles["remove-button"]} onClick={() => removeProduct(index)}>Remove</button>
            </div>
        </li>)
    }

    function verifCodePromo() {
        if(getPromo === false){
            const input = document.getElementById("cupon-value").value;

            if (input === codePromo) {
                alert("🎉You got 10% discount!🎉");
            const totalPriceCart = command.totalCost.dollars * 100 + command.totalCost.cents;
            const discount = Math.floor(totalPriceCart * 10 / 100);
            const finalPriceCents = totalPriceCart - discount;

            const centsPrice = finalPriceCents % 100;
            const dollarsPrice = Math.floor(finalPriceCents / 100);

            const discoutnCents = discount % 100;
            const discoutnDollars = Math.floor(discount / 100);

            const discountHTML = document.getElementById("discount");
            discountHTML.innerHTML = `Discount: ${discoutnDollars}<sup><small>${discoutnCents.toString().padStart(2, "0")}</small></sup>$`;


            stateCommand(c => ({
                ...c,
                totalCost: {
                dollars: dollarsPrice,
                cents: centsPrice,
                }
            }));

            setGetPromo(true);
        }else{
            alert("You already got the discount!");
        }}
        else {
                alert("Invalid code!");
        }
    }


    return(
        <>
            <div className={styles.container}>
                <div className={styles.products}>
                    <h1 className={styles.title}>My cart</h1>
                    <hr/>
                    <ul className={styles["products-container"]}>
                        {displayCart()}
                    </ul>
                </div>
                <div className={styles["container-total-cupon"]}>
                    <div className={styles.total}>
                        <h2 className={styles["title-total"]}>Order</h2>
                        <p className={styles["subtitle-total"]}>Products cost: {command.productsCost.dollars}<sup><small>{command.productsCost.cents.toString().padStart(2, "0")}</small></sup>$</p>
                        <p className={styles["subtitle-total"]}>Delivery cost: {command.deliveryCost.dollars}<sup><small>{command.deliveryCost.cents.toString().padStart(2, "0")}</small></sup>$</p>
                        <p id="discount" className={styles["subtitle-total"] + " " + styles.discount}></p>
                        <h3 className={styles["total-text"]}>Total:</h3>
                        <h3 className={styles["total-price"]}>{command.totalCost.dollars}<sup><small>{command.totalCost.cents.toString().padStart(2, "0")}</small></sup>$</h3>
                        <button className={styles.continue}>Continue</button>
                    </div>
                    <div className={styles.cupon}>
                        <p className={styles["cupon-title"]}>Do you have a cupon?</p>
                        <div className={styles.input}>
                            <input type="text" id="cupon-value" className={styles["cupon-text"]} placeholder='xxx-xxx-xxx'/>
                            <button className={styles["cupon-button"]} onClick={verifCodePromo}> &gt; </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Cart;