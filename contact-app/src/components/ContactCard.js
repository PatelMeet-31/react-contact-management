import { Link } from "react-router-dom";
import user from "../images/user.png";

const ContactCard = (props) => {
        const { id, name, email } = props.contact;
        return (
            <div className="item">
                <img className="ui avatar image" src={user} alt="user" /> 
            <div className="content">
                <Link 
                    to={ `/contact/${id}`} // URL of the contact detail page
                    state={{contact: props.contact}} // Pass contact data to the detail page
                >     
                    <div className="header">
                        {name}
                    </div>
                    <div>{email}</div>
                </Link>
            </div>
            <i 
                className="trash alternate outline icon right floated"
                style={{ color: "red", marginLeft: "10px", marginTop: "7px", cursor: "pointer" }}
                onClick={() => props.clickHanlder(id)}
            ></i>
            <Link 
                to={ `/edit`} // URL of the edit contact page
                state={{contact: props.contact}} // Pass contact data to the edit contact page
            >
                <i 
                    className="edit alternate outline icon right floated"
                    style={{ color: "blue", marginTop: "7px", cursor: "pointer" }}
                ></i>
            </Link>
        </div>
        )
}

export default ContactCard;
