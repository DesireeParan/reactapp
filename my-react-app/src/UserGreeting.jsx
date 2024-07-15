import PropTypes from 'prop-types';

function UserGreeting(props) {
    
     /*   if(props.isLoggedIn){
            return <h1>Welcome back, {props.username}!</h1>
        }
        else {
            return <h1>Please sign up.</h1>
        }
            or
    */

        const welcomeMessage =  <h1 className="welcome-message"> 
                                    Welcome back, {props.username}!
                                </h1>
        const loginPrompt =     <h1 className="login-prompt">
                                    Please sign up.
                                </h1>
        return (props.isLoggedIn ? welcomeMessage : loginPrompt);
    /* 
    
    or
        return (
            props.isLoggedIn ? <h1 className="welcome-message"> Welcome back, {props.username}!</h1> : 
                                <h1 className="login-prompt">Please sign up.</h1>
        )
    */
}

UserGreeting.propTypes = {
    isLoggedIn: PropTypes.bool,
    username: PropTypes.string,
}
//this default values will be automatic output if the props is not provided by the parent component.
UserGreeting.defaultProps = {
    isLoggedIn: false,
    username: "Guest",
}

export default UserGreeting;