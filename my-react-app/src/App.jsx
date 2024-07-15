//watch from : https://www.youtube.com/watch?v=CgkZ7MvWUAA //done

import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Food from './Food.jsx'
import Card from './Card.jsx'
import Button from './button/Button.jsx'
import Student from './Student.jsx'
import UserGreeting from './UserGreeting.jsx'
import List from './List.jsx'
import ClickableButton from './ClickableButton.jsx'
import ProfilePicture from './ProfilePicture.jsx'
import MyComponent from './MyComponent.jsx'
import Counter from './Counter.jsx'
import OnChange from './OnChange.jsx'
import ColorPicker from './ColorPicker.jsx'
import ToDoList from './ToDoList.jsx'
import UseEffect from './UseEffect.jsx'
import DigitalClock from './DigitalClock.jsx'
import UseContextA from './UseContextA.jsx'
import UseRef from './UseRef.jsx'
import Stopwatch from './Stopwatch.jsx'



function App() {

  const series = [
    {id: 1, name: "Alegria Girls Series", books: 3},
    {id: 2, name: "Alegria Boys Series", books: 3},
    {id: 3, name: "Rara Avis Series", books: 4}, 
    {id: 4, name: "Costa Leona Series", books: 15},
    {id: 5, name: "Elizalde Cousin Series", books: 3},
] 

  const othersfav = [
    {id: 6, name: "University Series", books: 5 },
    {id: 7, name: "College Series", books: 6},
    {id: 8, name: "Gazellian Series", books: 8}, 
    {id: 9, name: "Law Series", books: 3 },
   // {id: 10, name: "", books: 3},
  ] 

  return (
    <>
    <Header/>
    <Food/>
    <Card/>
    <Card/>
    <Button/>
    <Student name="Jonah Mae Pacala" age={33} isStudent={true}/>
    <Student name="Riguel Jameson Alleje" age={30} isStudent={false}/>
    <Student name="Ryu Sun Jae" age={32} isStudent={true}/>
    <Student name="Pietro Hidalgo" age={17} isStudent={false}/>
    <Student name="Larry" />
    <UserGreeting isLoggedIn={true} username="Jonah"/>
    <UserGreeting  username="Ryu"/>
    <>
     { series.length > 0 && <List items={series}  category="Series" /> }
     { othersfav.length > 0 && <List items={othersfav}  category="Other Series" />}
    </>
    <ClickableButton/>
    <ProfilePicture />
    <MyComponent />
    <Counter />
    <OnChange />
    <ColorPicker />
    <ToDoList />
    <UseEffect />
    <DigitalClock />
    <UseContextA/>
    <UseRef />
    <Stopwatch />
    <Stopwatch />


    <Footer/>

    </>
  )
} 

export default App;

//styling react using css without usin extrnal framework ot preprocessors

//props = read-only properties that are shared between components.
//        A parent component can send data to a child component.
//        <Component key=value />

//propTypes = a mechanism that ensures that the passed value
//            is of the correct datatype.
//            age: PropTypes.number

//conditional rendering = allows you to control what gets rendered
//                        in your application based on certain conditions
//                        (show, hide, or change components)

//you can install bootstrap by typing "npm install bootstrap" in your terminal.

//click event = an interaction when a user clicks on a specific element.
//              we can respond to click by passing 
//              a call back to the onClick event handler.

//React hook = Special function that allows functional components to use React feautures without writing class components ( React v16.8.0)
//             (useState, useEffect, useContext, useReducer, useCallback, useMemo, useRef, useLayoutEffect, useImperativeHandle, useDebugValue)
//  useState() = A React hook that allows the creation of a stateful variable
//        AND  a setter function to update its value in the Virtual DOM.
//               [name, setName]