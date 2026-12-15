import { useRef } from "react";
import { Link } from "react-router-dom"; // {} → named export (means it's not the default export)
import ContactCard from "./ContactCard"; // No {} → it is a default export

const ContactList = (props) => {

    // useRef() hook is used to directly access the search input element without causing a re-render
    const inputEl = useRef("");

    const deleteContactHandler = (id) => {      // (id) → receives the id from ContactCard
        props.getContactId(id);                 // passes the id to App.js
    }

    const renderContactList = props.contacts.map((contact) => {  // map() loops through contacts array and returns JSX for each contact
        return (
            <ContactCard contact={contact} clickHanlder={deleteContactHandler} key={contact.id} /> // Multiple ContactCards → key uniquely identifies each one for React
        )
    });

    const getSearchTerm = () => {
        // inputEl.current gives the input element, and .value gets the text entered by the user
        props.searchKeyword(inputEl.current.value);
    };

    return (
        <div className="ui secondary segment" style={{marginTop: "50px"}}>
            <h2>
                Contact List
                <Link to="/add" className="ui button blue right floated">
                    <i className="plus icon" />
                    Add Contact
                </Link>
            </h2>
            <div className="ui fluid icon input">
                <div className="ui icon input" style={{ width: '100%' }}>
                    <input 
                        ref={inputEl} // Connects useRef reference to this input element so we can access it using inputEl.current
                        type="text" 
                        placeholder="Search Contact" 
                        className="prompt" 
                        value={props.term} 
                        onChange={getSearchTerm}
                    />
                    <i className="search icon" />
                </div>
            </div>
            <div className="ui relaxed divided list">
                {renderContactList.length > 0 ? renderContactList : "No Contacts Available !"}
            </div>
        </div>
    )
}

export default ContactList;
