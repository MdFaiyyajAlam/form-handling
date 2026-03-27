import './App.css'
import SimpleForm from './SimpleForm'
import MultiInputForm from './MultiInputForm'
import AdvancedForm from './AdvancedForm'
import UncontrolledForm from './UncontrolledForm'
import BasicValidationForm from './BasicValidationForm'

function App() {
  return (
    <main className="forms-page">
      <SimpleForm />
      <MultiInputForm />
      <AdvancedForm />
      <UncontrolledForm />
      <BasicValidationForm />
    </main>
  )
}

export default App
