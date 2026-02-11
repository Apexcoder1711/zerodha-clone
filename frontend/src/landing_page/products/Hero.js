import React from 'react';

function Hero() {
    return (  
        <div className='container' style={{width : "1100px"}}>
            <div className='row mt-5 text-center'>
                <h3 className='mt-5'>Zerodha Products</h3>
                <p className='fs-4'>Sleek, modern, and intuitive trading platforms</p>
                <p className='mb-5'>
                    Check out our<a href='/' style={{textDecoration : "none"}}> investment offerings <i class="fa-solid fa-arrow-right"></i></a> 
                </p>
            </div>
            <div className='border-top mt-5'></div>
        </div>
    );
}

export default Hero;