import Content from "./component/Content.jsx"
import Header from "./component/Header.jsx"
import Total from "./component/Total.jsx"
import Part from "./component/Part.jsx"
import Course from "./component/Course.jsx"


const App = () => {

  const course = {
    id: 1,
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10,
        id: 1

      },

      {
        name: 'Using props to pass data',
        exercises: 7,
        id: 2

      },

      {
        name: 'State of a component',
        exercises: 14,
        id: 3
      },

      {
        name: 'State of pa',
        exercises: 12,
        id: 4
      },
      {
        name: 'Hola',
        exercises: 15,
        id: 5
      }


    ]

  }


  return (
    <div>
      <Course course={course} />
    </div>
  )


}

export default App 
