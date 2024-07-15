import React, {useState} from 'react';


function ColorPicker() {

    const [color, setColor] = useState('#f7f7f7');

    function handleColorChange(event) {
        setColor(event.target.value);
    }

   return (
        <div>
            <h1 className="color-picker-container">Color Picker</h1>
            <div className = "color-display" style={({backgroundColor: color})}>
                <p>Selected: {color}</p>
            </div>
            <label>Select a Color:</label>
            <input type="color" value={color} onChange={handleColorChange} />
        </div>
   )

}

export default ColorPicker;