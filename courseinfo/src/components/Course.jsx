const Course = ({course}) => {
  return (
    <>
      <Header name={course.name} />
      <Content parts={course.parts} />
    </>
  )
}

export default Course

const Header = ({name}) => <h2>{name}</h2>

const Content = ({parts}) => {
  return (
    <>
      <ul>
        {parts.map(part => <Part key={part.id} part={part} />)}
      </ul>
      <Total parts={parts}/>
    </>
    
  )
}

const Part = ({part}) => {
  return <li>{part.name} {part.exercises}</li>
}

const Total = ({parts}) => {
  const total = parts.reduce((s, p) => s + p.exercises, 0)
  return <p>Total of {total} exercises</p>
}
