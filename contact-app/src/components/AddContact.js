import React from "react";

class AddContact extends React.Component {
    state = {
        name: "",
        email: ""
    }

    add = (e) => {
        e.preventDefault(); // Prevent the default form submission behavior when the button is clicked
        if (this.state.name === "" || this.state.email === "") {
            alert("All the fields are mandatory!")
            return
        }
        this.props.addContactHandler(this.state);
        this.setState({ name: "", email: "" }) // Update the component state(clear the form fields) after successfully adding the contact
        this.props.navigate("/"); // Programmatically navigate back to the Contact List ("/") after adding the contact
    }

    render() {           // Class components use render() to return JSX  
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
                <h2>Add Contact</h2>
                <form className="ui form" onSubmit={this.add}>
                    <div className="field">
                        <label>Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Name"
                            value={this.state.name}
                            onChange={(e) => this.setState({ name: e.target.value })}
                        />
                    </div>
                    <div className="field">
                        <label>Email</label>
                        <input
                            type="text"
                            name="email"
                            placeholder="Email"
                            value={this.state.email}
                            onChange={(e) => this.setState({ email: e.target.value })}
                        />
                    </div>
                    <button className="ui button blue">Add</button>
                </form>
            </div>
        );
    }
}

export default AddContact;
