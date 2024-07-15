import React, {useState, useContext} from 'react';
import {UserContext} from './UseContextA.jsx';
import UseContextC from './UseContextC.jsx';

function UseContextB() {

    const user = useContext(UserContext);

    return (
        <div className="box">
            <div>
                <h1>ComponentB</h1>
                <h2>{`yow wazzup, ${user}`}</h2>
                <UseContextC />
            </div>
        </div>
    );
}


export default UseContextB;