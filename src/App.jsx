import './App.css'
import SimpleForm from './SimpleForm'
import MultiInputForm from './MultiInputForm'
import AdvancedForm from './AdvancedForm'
import UncontrolledForm from './UncontrolledForm'

function App() {
  return (
    <main className="forms-page">
      <SimpleForm />
      <MultiInputForm />
      <AdvancedForm />
      <UncontrolledForm />
    </main>
  )
}

export default App
