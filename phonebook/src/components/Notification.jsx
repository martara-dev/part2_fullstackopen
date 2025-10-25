const Notification = ({ message, type }) => { 
    if (message === null) {
        return null
    }

    var color = 'green'
    if(type === 'error'){
        color = 'red'
    }

    const notification = {
        color: `${color}`,
        background: 'lightgrey',
        fontSize: '20px',
        borderStyle: 'solid',
        borderRadius: '5px',
        padding: '10px',
        marginBottom: '10px'
    }

    return (
        <div style={notification}>
            {message}
        </div>
    )
}

export default Notification