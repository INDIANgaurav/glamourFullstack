import { BrowserRouter as Router } from 'react-router-dom';
import Hcm from "./HCM/Hcm"
import { ReduxProvider } from "./Shared/redux/Provider"
import { StyleProvider } from '@ant-design/cssinjs'; 

function App() {

  return (
    <>
      <StyleProvider hashPriority="high">
        <ReduxProvider>
          <Router>
            <Hcm />
          </Router>
        </ReduxProvider>
      </StyleProvider>
    </>
  )
}

export default App
