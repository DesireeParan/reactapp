import JSPic from './assets/js.jfif';

function Card() {
    return (
        <div className="card">
            <img src={JSPic} alt="jonaxxstories"></img>
            <h2 className="card-title">Jonaxx Stories</h2>
            <p className="card-text">A stories that guide you from your dream world far from your reality.</p>
        </div>
    );
}

export default Card;