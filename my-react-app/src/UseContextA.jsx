//useContext() = React Hook that allows you to share values
//              between having multiple level of components
//             without having to pass props down manually at every level.


//PROVIDER COMPONENT
//1. import {createContext} from 'react';
//2. export const MyContext = createContext();
//3. <MyContext.Provider value={user}>
//     <Child/>
// </MyContext.Provider>

//CONSUMER COMPONENTS
//1. import React, {useContext} from 'react';
//   import { MyContext} from './UseContextA';
//2. const value = useContext(MyContext);


import React, {useState, createContext} from 'react';
import UseContextB from './UseContextB.jsx';

export const UserContext = createContext();

function UseContextA() {

    const [user, setUser] = useState('Jonah Mae Pacala');

    return (
        <div className="box">
            <div>
                <h1>ComponentA</h1>
                <h2>{`Hello, ${user}`}</h2>
                <UserContext.Provider value={user}>
                    <UseContextB user={user}/>
                </UserContext.Provider>

            </div>
        </div>
    );

    /* // you can use this if you didnt use any useContext,  use the props
       return (
        <div className="box">
            <div>
                <h1>ComponentA</h1>
                <h2>{`Hello, ${user}`}</h2>
                <ComponentB user={user}/>

            </div>
        </div>
    );
    */
}

export default UseContextA;