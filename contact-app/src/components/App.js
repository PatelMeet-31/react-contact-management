import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { v4 as uuid } from "uuid";
import api from '../api/contacts';
import './App.css';
import Header from './Header';
import AddContact from './AddContact';
import ContactList from './ContactList';
import ContactDetail from './ContactDetail';
import EditContactRoute from './EditContact';

function App() {
    // const LOCAL_STORAGE_KEY = "contacts";
    const [contacts, setContacts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [searchResults, setSearchResults] = useState([]);

    //Retrieve Contacts from JSON Server
    const retrieveContacts = async () => {
        const response = await api.get("/contacts");
        return response.data;
    }

    const addContactHandler = async (contact) => {
        const request = {
            id: uuid(),
            ...contact
        }
        const response = await api.post("/contacts", request)
        setContacts([...contacts, response.data]); // Update the contacts state by adding the new contact to the existing contacts
    }

    const updateContactHandler = async (contact) => {
        const response = await api.put(`/contacts/${contact.id}`, contact);
        const { id } = response.data;
        setContacts(
            contacts.map((contact) => {
                return contact.id === id ? response.data : contact;
            })
        );
        // console.log(response.data);
        
    };

    const removeContactHandler = async (id) => {
        await api.delete(`/contacts/${id}`);
        const newContactList = contacts.filter((contact) => {
            return contact.id !== id;
        })
        setContacts(newContactList);
    }

    const searchHandler = (searchTerm) => {
        setSearchTerm(searchTerm);
        if(searchTerm !== ""){
            const newContactList = contacts.filter((contact) => {
                return Object.values(contact)
                    .join(" ")
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase());
                });
            setSearchResults(newContactList);
        }
        else{
            setSearchResults(contacts);
        }
    };

    // Load the saved contacts from localStorage on the first render(when the component mounts) after refresh to persist the data 
    useEffect(() => {
        // Get contacts from localStorage
        // const storedContacts = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY));
        // if (storedContacts){
        //     setContacts(storedContacts);
        // }
        // Get contacts from JSON Server
        const getAllContacts = async () => {
            const allContacts = await retrieveContacts();
            if (allContacts) setContacts(allContacts);
        }
        getAllContacts();
    }, []);

    // Save the updated contacts to localStorage whenever the contacts state changes
    useEffect(() => {
        // localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(contacts));
    }, [contacts]);

    // AddContact is a class component, so it cannot use the useNavigate() hook directly.
    // This wrapper is a function component, so it can use useNavigate() and pass the navigate function to AddContact as a prop.
    function AddContactRoute(props) {
        const navigate = useNavigate();
        return <AddContact {...props} navigate={navigate} />;
    }

    return (
        <div className="ui container">
            <Router>
                <Header />   {/* JSX: Using components like custom HTML elements */}
                <Routes>
                    <Route 
                        path="/" 
                        element={
                            <ContactList 
                                /* Pass data to child component using props */
                                contacts={searchTerm.length < 1 ? contacts : searchResults} 
                                getContactId={removeContactHandler}
                                term={searchTerm}
                                searchKeyword={searchHandler}
                            />
                        } 
                    />
                    <Route 
                        path="/add"
                        element={
                            <AddContactRoute 
                            addContactHandler={addContactHandler}
                            />
                        } 
                    />
                    <Route 
                        path="/edit"
                        element={
                            <EditContactRoute
                            updateContactHandler={updateContactHandler}
                            />
                        } 
                    />
                    <Route 
                        path="/contact/:id"
                        element={<ContactDetail />} 
                    />
                </Routes>
            </Router>
        </div>
    );
}

export default App;
