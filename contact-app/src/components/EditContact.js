import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

class EditContact extends React.Component{

    // props flow: App → EditContactRoute → EditContact → constructor → super(props) → this.props → use this.props

    constructor(props){ // Used to initialize the component's state with the selected contact data
        super(props) // Required in constructor before using this; passes props to the parent React.Component class

        // Get the selected contact from props and use it to initialize the edit form
        const {id, name, email} = this.props.location.state.contact;
        this.state = {
            id,
            name,
            email
        }
    }

    update = (e) => {
        e.preventDefault(); // Prevent the default form submission behavior when the button is clicked
        if(this.state.name === "" || this.state.email === ""){
            alert("All the fields are mandatory!")
            return
        }
        this.props.updateContactHandler(this.state);
        this.props.navigate("/"); // Programmatically navigate back to the Contact List ("/") after updating the contact
    }

    render(){           // Class components use render() to return JSX  
        return (
            <div className="ui main" style={{ marginTop: '50px' }}>
                <button // By default, a button inside a form has type="submit".
                    type="button"
                    className="ui button"
                    onClick={() => this.props.navigate("/")}
                >
                    <i className="arrow left icon"></i>
                    Back to Contacts
                </button>
                <h2>Edit Contact</h2>
                <form className="ui form" onSubmit={this.update}>
                    <div className="field">
                        <label>Name</label>
                        <input 
                            type="text" 
                            name="name" 
                            placeholder="Name"
                            value={this.state.name}
                            onChange={ (e) => this.setState({name: e.target.value})}
                        />
                    </div>
                    <div className="field">
                        <label>Email</label>
                        <input 
                            type="text" 
                            name="email" 
                            placeholder="Email" 
                            value={this.state.email}
                            onChange={ (e) => this.setState({email: e.target.value})}
                        />
                    </div>
                    <button className="ui button blue">Update</button>
                </form>
            </div>
        );
    }
}

// Class components cannot use React Router hooks directly.
// This wrapper is a functional component, so it can use useLocation() and useNavigate().
// It passes the location and navigate values to EditContact as props.
function EditContactRoute(props) {
    const location = useLocation();
    const navigate = useNavigate();
    return (
        <EditContact
            {...props}
            location={location}
            navigate={navigate}
        />
    );
}

export default EditContactRoute;
