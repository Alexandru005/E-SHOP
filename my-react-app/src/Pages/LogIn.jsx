import styles from '../Account-page-css/LogIn.module.css'
import AccountPage from './AccountPage.jsx'
import { useState } from 'react';

function LogIn(){
    const username = "alex005";
    const password = "parola123";

    const [logedIn, stateLogedIn] = useState(false);


    function inputVerify(){
        const usernameInput = document.getElementById("user").value;
        const passwordInput = document.getElementById("pass").value;

        if(username === usernameInput && password === passwordInput)
            stateLogedIn(true);
        else
            alert("Invalid data!");
    }

    if(logedIn)
        return <AccountPage/>

    return(
        <>
            <div className={styles.container}>
                <div className={styles["container-login"]}>
                    <div className={styles["login-section"]}>
                        <h1 className={styles.title}>Conect to your account</h1>
                        <hr className={styles.hr}/>
                        <div className={styles["input-section"]}>
                            <input type='text' id="user" placeholder='username' required></input>
                            <br/>
                            <input type='text' id="pass" placeholder='password' required></input>
                            <br/>
                            <button type="submit" onClick={inputVerify}>Log in</button>
                        </div>
                    </div>

                    <p>You don't have an account? - <a href="#">Sign Up</a></p>
                </div>
            </div>
        </>
    );
}

export default LogIn