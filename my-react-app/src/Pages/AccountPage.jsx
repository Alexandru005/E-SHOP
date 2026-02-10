import styles from '../Account-page-css/AccountPage.module.css'
import profilePic from '../assets/profilePicture.jpg'

function AccountPage(){

    return(
        <>
            <div className={styles["container-acc"]}>
                <div className={styles.profile}>
                    <img src={profilePic}></img>
                    <h2>Stefanescu Alexandru</h2>    
                </div>
                <div className={styles.years}>
                    <h2>You are our client for the last:</h2> 
                    <h3>6 YEARS</h3>   
                </div>
                <div className={styles.location}>
                    <h2>Your saved locations and numbers:</h2>
                    <h3>Phone number: 07377122938</h3>
                    <h3>Adress: Romania, Timis, Timisoara, Str Ovidiu, Bl E6, Sc H, Ap 4</h3>
                </div>
                <div className={styles.orders}>
                    <h2>In this time you have placed:</h2>    
                    <h3>10 Orders</h3>
                </div>
            </div>
        </>
    );
}

export default AccountPage;