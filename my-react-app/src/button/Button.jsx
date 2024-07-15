//import './Button.module.css' //using this css module are for its unique style of its own per components


function Button() {

    const styles = {
            backgroundColor: "rgb(50, 50, 190)",
            color: "white",
            padding: "10px 20px",
            borderRadius: "5px",
            border: "none",
            cursor: "pointer",
    } //however continuously using style method here will not be recommended as it will be difficult to maintain the code.
        // So, we will use CSS modules to maintain the code.
   
    return (
      //  <button style={styles}>Click me</button>
        <button className="button">Click me</button>
    );

}

export default Button;