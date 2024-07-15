import React, {useState, useContext} from 'react';
import {UserContext} from './UseContextA';



function UseContextD() {

    const user = useContext(UserContext);

    return (
        <div className="box">
            <div>
                <h1>ComponentD</h1>
                <h2>{`Bye, ${user}`}</h2>
            </div>
        </div>
    );

    //you can use this if you didnt use any useContext
   /* return (
        <div className="box">
            <div>
                <h1>ComponentD</h1>
                <h2>{`Bye, ${props.user}`}</h2>
            </div>
        </div>
    ); */

}

export default UseContextD;
