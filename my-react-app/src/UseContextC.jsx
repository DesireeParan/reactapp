import React, {useState, useContext} from 'react';
import {UserContext} from './UseContextA.jsx';
import UseContextD from './UseContextD.jsx';

function UseContextC() {

    const user = useContext(UserContext);
    
        return (
            <div className="box">
                <div>
                    <h1>ComponentC</h1>
                    <h2>{`Hello again, and again, ${user}`}</h2>
                    <UseContextD />
                </div>
            </div>
        );
}

export default UseContextC;