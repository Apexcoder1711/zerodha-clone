import React from 'react';

function Hero() {
    return ( 
        <div className='container p-5' style={{marginTop : "-100px"}}>
            <div className='row text-center'>
                <img src='media/homeHero.png' alt='Hero Img' className='mb-3 p-5' ></img>
                <h1 >Invest in Everything</h1>
                <p className='para'>Online platforms to invest in stocks , derivatives , mutual funds, and more</p>
                <button style={{width : "20%" , margin : "0 auto"}} className='p-2 btn btn-primary fs-5 mt-2'>Signup now</button>
            </div>
        </div>
     );
}

export default Hero;