
// defaultProps = default values for props in case they are not
//              passed from the parent component.
//              name: "Guest"

import PropTypes from 'prop-types';

function Student(props) {
    
    return (

        <div className="student">
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>Student: {props.isStudent ? 'Yes' : 'No'}</p> 

        </div>

    );

}

Student.propTypes = {
    name: PropTypes.string.isRequired,
    age: PropTypes.number,
    isStudent: PropTypes.bool,
}

Student.defaultProps = {
    name: "Guest",
    age: 18,
    isStudent: false,
} //so if in the App.jsx the prop default will automatically be render the student default props unless the prop is passed from the parent component

export default Student;