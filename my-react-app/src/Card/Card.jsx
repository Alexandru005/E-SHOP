import styles from './Card.module.css'
import Star1 from '../assets/1-star.jpg'
import Star2 from '../assets/2-star.jpg'
import Star3 from '../assets/3-star.jpg'
import Star4 from '../assets/4-star.jpg'
import Star5 from '../assets/5-star.jpg'
import PropTypes from 'prop-types'

function Card({ imageSrc = "", productName = "Product Name", price = 0 }) {
    return (
        <div className={styles["card-container"]}>
            <div className={styles["card-img"]}>
                <img alt="product" src={imageSrc} />
            </div>
            <h2 className={styles["product-title"]}>{productName}</h2>
            <p className={styles.stars}>
                <img src={Star1} alt="review" />
            </p>
            <p className={styles.price}>{price}$</p>
        </div>
    );
}

Card.propTypes = {
    imageSrc: PropTypes.string,
    productName: PropTypes.string,
    price: PropTypes.number,
}

export default Card;
