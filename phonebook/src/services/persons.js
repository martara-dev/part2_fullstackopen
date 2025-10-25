import axios from 'axios'
const baseUrl = 'http://localhost:3001/persons'

const getAll = () => {
    const request = axios.get(baseUrl)
    return request.then(response => response.data)
}

const insertNew = (object) => {
    const request = axios.post(baseUrl, object)
    return request.then(response => response.data)
}

const updateOne = (id, newObject) => {
    const request = axios.put(`${baseUrl}/${id}`, newObject)
    return request.then(response => response.data)
}

const deleteOne = (id) => {
    const request = axios.delete(`${baseUrl}/${id}`)
    return request.then(() => 'Delete successful')
}

export default { getAll, insertNew, deleteOne, updateOne }