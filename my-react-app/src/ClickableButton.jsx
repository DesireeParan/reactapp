
//click event = an interaction when a user clicks on a specific element.
//              we can respond to click by passing 
//              a call back to the onClick event handler.


function ClickableButton() {

   // (1) 
  //  const handleClick = () => console.log("Yay, you clicked me!");
  //  const handleClick2 = (name) => console.log(`${name} you clicked me again!`);

  // (2)
  //adding some condition to the button click handle
  /*  let count = 0;
    const handleClick = (name) => {
        if(count < 3){
            count++;
            console.log(`${name} you clicked me ${count} time/s!`);
        } else {
            console.log(`${name} you clicked me again!`);
            count = 0;
        }
    } */

        // (3)
    //click events were automatically provided with an event argument
        // e shorts for event, you can use (event) word itself or just an (e)
     //  const handleClick  = (e) => console.log(e); //if the button is clicked, the syntheticBaseEvent will be displayed in the console
         const handleClick  = (e) => e.target.textContent = "You clicked me again!"; //if the button is clicked, the text will be changed to "You clicked me again!"


    return(
     // (1)   <button onClick={handleClick} >Click me!</button> //a button that when clicked will display a message in the console
     //   <button onClick={() => handleClick2("Nice,")} >Click me now !</button> //another way of clicking the button and will display message to the console
    // (2)   <button onClick={() => handleClick("Hey,")}  >Click me now!</button> //another way of clicking the button and will display message to the console
     // (3)   <button onClick={(e) => handleClick(e)} >Click me now!</button> //one click
        <button onDoubleClick={(e) => handleClick(e)} >Click me now!</button> //double click for the button to change the text in it.
    
    );
}

export default ClickableButton; 