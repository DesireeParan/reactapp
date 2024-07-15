import React, {useState} from 'react';
//will be using useState from react

function MyComponent() {


    //car
    const [car, setCar] = useState({
        year: 2024,
        make: "Toyota",
        model: "Vios"
    });

    function handleYearChange(event) {
       // setCar({year: 2025, }); //this will change the year to 2025 automatically even if you didnt input in the input tag
       // setCar({...car, year: 2023});  //the number can be clickable and editable but when it heat 2025, it wont change the number.
       // setCar({year: 2024, make: "Ford", model: "Mustang", year: 2025}); //overwrite the year if you repeat it. From 2024 will change into 2025
        setCar({...car, year: event.target.value}); //this will change the year to the input value
    }

    function handleMakeChange(event) {
        setCar(c => ({...c, make: event.target.value})); //another way to change the value from the input tag
    }

    function handleModelChange(event) {
        setCar(c => ({...c, model: event.target.value}));
    }

    //name
    const [name, setName] = useState("Guest"); //the name "Guest" will be display unless the button is clicked.
    const [age, setAge] = useState(0); //the age "0" will be display unless the button is clicked.
    const [isEmployed, setIsEmployed] = useState(false); //the isEmployed "false" will be display unless the button is clicked.

    const updateName = () => {
        setName("Jonah Mae Pacala");
    } //this will set the name when the button is clicked

    const incrementAge = () => {
        setAge(age + 1); //every clicked to the button the number of age increases
    } //this will increment the age by 1 when the button is clicked

    const toggleEmployedStatus = () => {    
        setIsEmployed(!isEmployed); // everytime the button is clicked, it will change it from false to true, and true to false.
    } 

    //food
    const [foods, setFoods] = useState(["Pizza", "Burger", "Pasta", "Fries", "Ice Cream"]); //the array of foods
    
    function handleAddFood(){
        const newFood = document.getElementById("foodInput").value;
        document.getElementById("foodInput").value = "";

        setFoods(f => ([...f, newFood])); //user will input text to add in the food list
    }

    function handleRemoveFood(index){
        setFoods(foods.filter((_, i) => i !== index));
    }

    //add_books
    const [books, setBooks] = useState([]);
    const [year, setYear] = useState(new Date().getFullYear());
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [series, setSeries] = useState("");

    function handleAddBook() {
        const newBook = {year: year,
                         title: title,
                         author: author, 
                         series: series};

        setBooks(b => ([...b, newBook]));

        setYear(new Date().getFullYear());
        setTitle("");
        setAuthor("");
        setSeries("");
    }

    function handleRemoveBook(index) {
     setBooks(b => b.filter((_, i) => i !== index));   
    }

    function handleYearChange(event) {
        setYear(event.target.value);
    }

    function handleTitleChange(event) {
        setTitle(event.target.value);
    }

    function handleAuthorChange(event) {
        setAuthor(event.target.value);
    }

    function handleSeriesChange(event) {
        setSeries(event.target.value);
    }

    return (
        <div>
            <div className="name">
                <p>Name: {name}</p>
                <button onClick={updateName}>Set Name</button> 

                <p>Age: {age}</p>
                <button onClick={incrementAge}>Increment Age</button> 
        
                <p>Employed? : {isEmployed ? "Yes" : "No"}</p>
                <button onClick={toggleEmployedStatus}>Toggle status</button>
            </div>

            <div className="car">
                <p>Car Year: {car.year}</p>
                <p>Car Brand: {car.make}</p>
                <p>Car Model: {car.model}</p>

                <input type="number" value= {car.year} onChange={handleYearChange}/><br/>
                <input type="text" value= {car.make} onChange={handleMakeChange}/><br/>
                <input type="text" value= {car.model} onChange={handleModelChange}/><br/>
            </div>

            <div className="food">
                    <h2>Favorite Foods</h2>
                    <ul>
                        {foods.map((food, index) => <li key={index} onClick={() => handleRemoveFood(index)}>{food}</li>)}
                    </ul>
                    <input type="text" id="foodInput" placeholder="Enter food name" />
                    <button onClick={handleAddFood}>Add Food</button>
            </div>

            <div className="add_books">
                <h2>Add Books</h2>
                <ul>
                    {books.map((book, index) => 
                        <li key={index} onClick={() => handleRemoveBook(index)}>
                            {book.year} - {book.title} by {book.author} ({book.series})
                        </li>
                    )}
                </ul>
                <input type="number" value={year} onChange={handleYearChange} placeholder="Enter year" /><br/>
                <input type="text" value={title} onChange={handleTitleChange} placeholder="Enter title" /><br/>
                <input type="text" value={author} onChange={handleAuthorChange} placeholder="Enter author" /><br/>
                <input type="text" value={series} onChange={handleSeriesChange} placeholder="Enter series" /><br/>
                <button onClick={handleAddBook}>Add Book</button>
            </div>
        
        
        
        </div>
        
        
    )

}

export default MyComponent;