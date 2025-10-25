import { useState, useEffect } from 'react'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Person from './components/Person'
import Notification from './components/Notification'
import personService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [message, setMessage] = useState(null)
  const [messageType, setMessageType] = useState('success')

  useEffect(() => {
    personService
      .getAll()
      .then(persons => {
          setPersons(persons)
      })
  }, [])

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const addPerson = (event) => {
    event.preventDefault()
    if (persons.findIndex(person => person.name === newName) != -1) {
      if(confirm(`${newName} is already added to phonebook, replace the old number with a new one?`)){
        const person = persons.find(person => person.name === newName)
        const personUpdated = {
          name: person.name,
          number: newNumber
        }
        const id = person.id
        
        personService
        .updateOne(id, personUpdated)
        .then(returnedPerson => {
          setPersons(persons.map(person => person.id !== id ? person : returnedPerson))
          setNewName('')
          setNewNumber('')
          setMessage(`Updated ${returnedPerson.name}`)
          setMessageType('success')
          setTimeout(() => {
            setMessage(null)
          }, 5000)
        })
        .catch(error => {
          console.log(`Cannot update ${person.name}: ${error}`)
          setMessage(`Information of ${person.name} has already been removed from server`)
          setMessageType('error')
          setTimeout(() => {
            setMessage(null)
          }, 5000)
        })
      }
    } else {
      const person = {
        name: newName,
        number: newNumber
      }
      personService
        .insertNew(person)
        .then(returnedPerson => {
          setPersons(persons.concat(returnedPerson))
          setNewName('')
          setNewNumber('')
          setMessage(`Added ${returnedPerson.name}`)
          setMessageType('success')
          setTimeout(() => {
            setMessage(null)
          }, 5000)
        })
        .catch(error => {
          console.log(`Cannot insert ${person.name}: ${error}`)
          setMessage(`Information of ${person.name} has already been removed from server`)
          setMessageType('error')
          setTimeout(() => {
            setMessage(null)
          }, 5000)
        })
    }
  }

  const deletePerson = (person) => {
    if(confirm(`Delete ${person.name}?`)){
      const id = person.id
      personService
        .deleteOne(id)
        .then(() => {
          setPersons(persons.filter(n => n.id !== id))
          setMessage(`Deleted ${person.name}`)
          setMessageType('success')
          setTimeout(() => {
            setMessage(null)
          }, 5000)
        })
        .catch(error => {
          console.log(`Cannot delete ${person.name}: ${error}`)
          setMessage(`Information of ${person.name} has already been removed from server`)
          setMessageType('error')
          setTimeout(() => {
            setMessage(null)
          }, 5000)
        })
      }
  }

  const filterPersons = (event) => {
    setFilter(event.target.value)
  }

  const personsToShow = filter === ''
    ? persons
    : persons.filter(person => person.name.toLowerCase().includes(filter.toLowerCase()))

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={message} type={messageType} />
      <Filter filter={filter} filterPersons={filterPersons} />
      <h3>add a new</h3>
      <PersonForm newName={newName} newNumber={newNumber} handleNameChange={handleNameChange} handleNumberChange={handleNumberChange} addPerson={addPerson} />
      <h3>Numbers</h3>
        <ul>
          {personsToShow.map(person => <Person key={person.id} person={person} deletePerson={() => deletePerson(person)} />)}
        </ul>
    </div>
  )
}

export default App