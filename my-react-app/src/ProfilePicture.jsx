

function ProfilePicture(props) {

    const imageUrl = './src/assets/js.jfif'
   // const handleClick = () => console.log("Yay, you clicked me!"); //for commom click handle
   // const handleClick = (e) => console.log("Yay, you clicked me!"); //for eventbased click
    const handleClick = (e) => e.target.style.display = "none"; //this will display nothing to the console when the clicked happened

  return (
   // <img onClick={handleClick} src={imageUrl} alt="Profile" />
   <img onClick={(e) => handleClick(e)} src={imageUrl} alt="Profile" />
  );
}

export default ProfilePicture;