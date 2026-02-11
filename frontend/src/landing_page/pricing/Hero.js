import React from 'react';

function Hero() {
    return ( 
        <div className='container' style={{width : "1100px"}}>
            <div className='row mt-5 text-center'>
                <h2 className='mt-5'>Charges</h2>
                <p className='text-muted fs-4'>List of all charges and taxes</p>
            </div>
            <div className='row mt-5'>
                <div className='col-4 mt-5'>
                    <img src='media/pricing0.svg' alt='pricing0' style={{width : "300px"}}></img>
                    <h3 className='mt-3 text-center'>Free equity delivery</h3>
                    <p className='mt-4 text-center text-muted' style={{lineHeight : "28px"}}>All equity delivery investments (NSE, BSE), <br/> are absolutely free — ₹ 0 brokerage.</p>
                </div>
                <div className='col-4 mt-5'>
                    <img src='media/other-trades.svg' alt='pricing0' style={{width : "300px"}}></img>
                    <h3 className='mt-3 text-center'>Intraday and F&O trades</h3>
                    <p className='mt-4 text-center text-muted' style={{lineHeight : "28px"}}>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>
                <div className='col-4 mt-5'>
                    <img src='media/pricing0.svg' alt='pricing0' style={{width : "300px"}}></img>
                    <h3 className='mt-3 text-center'>Free direct MF</h3>
                    <p className='mt-4 text-center text-muted' style={{lineHeight : "28px"}}>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>
            </div>
        </div>
     );
}

export default Hero;