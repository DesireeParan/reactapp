//onChange = event handler used primarily with form elements
//           ex.  <input>, <textarea>, <select>, <radio>
//           Triggers a function every time the value of the input changes

import React, {useState} from 'react';

function OnChange() {

    const [name, setName] = useState('Guest');
    const [quantity, setQuantity] = useState(1);
    const [comment, setComment] = useState('');
    const [payment, setPayment] = useState('Cash'); // ['Cash', 'Credit Card', 'Debit Card'
    const [shipping, setShipping] = useState(''); // ['Pickup', 'Delivery'
    
    function handleNameChange(event) {
        setName(event.target.value);
    }

    function handleQuantityChange(event) {
        setQuantity(event.target.value);
    }

    function handleCommentChange(event) {
        setComment(event.target.value);
    }

    function handlePaymentChange(event) {
        setPayment(event.target.value);
    }

    function handleShippingChange(event) {
        setShipping(event.target.value);
    }



    return (
        <div>
            <input value={name} onChange={handleNameChange} type="text"></input>
            <p>Name: {name}</p>

            <input value={quantity} onChange={handleQuantityChange} type="number" />
            <p>Quantity: {quantity}</p>

            <textarea value={comment} onChange={handleCommentChange} 
            placeholder="enter delivery instructions" />
            <p>Comment: {comment}</p>

            <select value={payment} onChange={handlePaymentChange}>
                <option value="">---Select an Option ---</option>
                <option value="Cash">Cash</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Debit Card">Debit Card</option>
            </select>
            <p>Paymnet: {payment}</p> 

            <label>
                <input type="radio" value="Pick Up"
                        checked={shipping === "Pick Up"}
                        onChange={handleShippingChange}
                />
                Pick Up
            </label> 
            <br />
            <label>
                <input type="radio" value="Delivery"
                        checked={shipping === "Delivery"}
                        onChange={handleShippingChange}
                />
                Delivery
            </label>
            <p>Shipping: {shipping}</p>
        </div>
    )

}

export default OnChange;