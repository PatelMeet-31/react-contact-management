import { Link, useLocation } from "react-router-dom";
import user from "../images/user.jpg";

const ContactDetail = () => {
    const location = useLocation();
    const { name, email } = location.state.contact;

    return (
        <div className="main">
            <div className="ui card centered" style={{marginTop: "60px", cursor: "pointer"}}>
                <div className="image">
                    <img src={user} alt="user" />                            
                </div>
                <div className="content">
                    <div className="header">{name}</div>
                    <div className="description">{email}</div>
                </div>
            </div>
            <div className="ui center aligned grid" style={{ marginTop: "18px" }}>
                <Link to="/" className="ui button blue">Back to Contact List</Link>
            </div>
        </div>
    )
}

export default ContactDetail;
