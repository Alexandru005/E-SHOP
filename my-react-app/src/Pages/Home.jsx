import Cover from '../assets/coverPhoto.jpg';
import product1 from "../assets/minge-tenis.jpg";
import product2 from "../assets/laptop.jpg";
import Card from '../Card/Card.jsx'

function Home(){

    const stylesCardContainer={
        display: "grid",
        width: "fit-content",
        margin: "20px auto",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "25px",
    }

    const stylesCover={
        width: "100%",
        height: "auto",
        margin: "3px 0",
        borderBottomLeftRadius: "15px",
        borderBottomRightRadius: "15px",
        boxShadow: "1px 5px 10px #333",
    }

    return(
        <>
            <img alt="photo cover" src={Cover} style={stylesCover}></img>
            
            {/* Products */}
            <div style={stylesCardContainer}>
                <Card imageSrc={product2} productName="Laptop" price={1000}/>
                <Card imageSrc={product1} productName="Minge de tenis" price={3}/>
                <Card imageSrc={product2} productName="Laptop" price={1000}/>
                <Card imageSrc={product1} productName="Minge de tenis" price={3}/>
                <Card imageSrc={product1} productName="Minge de tenis" price={3}/>
                <Card imageSrc={product2} productName="Laptop" price={1000}/>
                <Card imageSrc={product1} productName="Minge de tenis" price={3}/>
                <Card imageSrc={product2} productName="Laptop" price={1000}/>
                <Card imageSrc={product2} productName="Laptop" price={1000}/>
                <Card imageSrc={product1} productName="Minge de tenis" price={3}/>
                <Card imageSrc={product2} productName="Laptop" price={1000}/>
                <Card imageSrc={product1} productName="Minge de tenis" price={3}/>
                <Card imageSrc={product1} productName="Minge de tenis" price={3}/>
                <Card imageSrc={product2} productName="Laptop" price={1000}/>
                <Card imageSrc={product1} productName="Minge de tenis" price={3}/>
                <Card imageSrc={product2} productName="Laptop" price={1000}/>
            </div>
        </>
    );
}

export default Home