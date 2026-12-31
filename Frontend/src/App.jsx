import { RouterProvider } from "react-router"
import { router } from "./app.routes.jsx"
import { AuthProvider} from "./features/auth/auth.provider.jsx"
import { InterviewProvider } from "./features/interview/interview.provider.jsx"

function App() {


  // provide a prop named router to the routerprovider component and the value of prop is imported router variable
   
  return (

    // we are applying the context provider to the entire application so that all the components can access the context values. 

    <AuthProvider>
      <InterviewProvider>
        <RouterProvider router = {router} />
      </InterviewProvider>
    </AuthProvider>
  )
  
      
}

export default App
