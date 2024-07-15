import PropTypes from 'prop-types';



function List(props) {
    
  /*  const series = [
        {id: 1, name: "AGS", books: 3},
        {id: 2, name: "ABS", books: 3},
        {id: 3, name: "RAS", books: 4}, 
        {id: 4, name: "CLS", books: 15},
        {id: 5, name: "ECS", books: 3},
    ] */ // or you can put it in the App.jsx file
    
   //series.sort((a, b) => a.name.localeCompare(b.name)); //sorts the array in ascending order
  // series.sort((a, b) => b.name.localeCompare(a.name)); //sorts the array in descending order
  //  series.sort((a, b) => a.books - b.books); //sorts the array in numeric ascending order of books 
 //   series.sort((a, b) => b.books - a.books); //sorts the array in numeric descending order of books

   // const lowNumBook = series.filter(series => series.books > 5); //it shows all the name of the series if the book number is greater than 5 otherwise not.
    // const lowNumBook = series.filter(series => series.books < 5); //it shows all the name of the series if the book number is less than 5 otherwise not.
   // const lowNumBook = series.filter(series => series.books <= 5); //it shows all the name of the series if the book number is less than or equal 5 otherwise not.
  // const lowNumBook = series.filter(series => series.books >= 5); //it shows all the name of the series if the book number is greater than or equal 5 otherwise not.
   
 /*  const listItems = lowNumBook.map((lowNumBook) =>
        <li key={lowNumBook.id}>
            {lowNumBook.name}: &nbsp; 
            <b>{lowNumBook.books}</b> books
        </li>);  */

        const category = props.category;
        const itemList = props.items;

        const listItems = itemList.map((item) =>
            <li key={item.id}>
                {item.name}: &nbsp; 
                <b>{item.books}</b> books
            </li>); 
            


  /*  const listItems = series.map((series) =>
    <li key={series.id}>
        {series.name}: &nbsp; 
        <b>{series.books}</b> books
    </li>);  */

    return (
        <>
        <h1 className="list-category">{category}</h1>
        <ol className="list-items">
            {listItems}
        </ol>
        </>
    );
}

List.defaultProps = {
    category: "Category",
    items: [],
}

List.propTypes = {
    category: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.shape({id: PropTypes.number, name: PropTypes.string, books: PropTypes.number})),
}

export default List;