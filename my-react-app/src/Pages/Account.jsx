import LogIn from './LogIn.jsx'
import AccountPage from './AccountPage.jsx'

function Account(){

    const conected = false;

    return(
        <>
            {conected === false ? <LogIn /> : <AccountPage />}
        </>
    );
}

export default Account;