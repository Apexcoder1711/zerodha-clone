import React from 'react';

function Awards() {
    return ( 
        <div className='container'>
            <div className='row '>
                <div className='col-6'>
                    <img src='media/largestBroker.svg' alt='Largest broker' className='mt-5 p-5'></img>
                </div>
                <div className='col-6 p-4 mt-5'>
                    <h1 className='mt-5'>Largest Stock Broker in India</h1>
                    <p className='mt-4'>2+ million zerodha clients contribute to over 15% of all retail order volumes in india daily by trading and investing in :</p>
                    <div className='container mt-5' >
                        <div className='row '>
                            <div className='col'>
                                <ul>
                                    <li><p>Future and options</p></li>
                                    <li><p>Commodity and derivatives</p></li>
                                    <li><p>Currency derivartives</p></li>
                                </ul>
                            </div>
                            <div className='col'>
                                <ul>
                                    <li><p>Stocks and IPOs</p></li>
                                    <li><p>Direct Mutual funds</p></li>
                                    <li><p>Bond and Govt. Securities</p></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <img src='media/pressLogos.png' alt='press logo' className='mt-1' style={{width : "70%"}}></img>
                </div>
            </div>
        </div>
    );
}

export default Awards;