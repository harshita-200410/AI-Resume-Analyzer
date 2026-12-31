import {useState} from "react"
import "../auth.form.scss"
import { useNavigate, Link} from "react-router";
import { useAuth } from '../hooks/useAuth'



//auth.form.scss — form ka design.
//useNavigate — code se doosre page par jaane ke //liye.Link — click karke doosre page par jaane ke liye.
//useAuth — apne authentication functions lene ke liye.
//useState — email aur password ki values rakhne ke liye.

const Login = () => {

    
    const {loading, handleLogin} = useAuth();
    const navigate = useNavigate()
    
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    /** handles form submission -> browser, dont't refresh the page(default submit behaviour) but instead thsi function will handle it itself. */  

    const handleSubmit = async (event) => {
        event.preventDefault();

        //login logic here
        try {
            await handleLogin({ email, password });
            navigate("/");
        } catch (err) {
            console.log("Login failed:", err);
        }
    }

    if(loading){
        return (<main><h1>Loading...</h1></main>)
    }

  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>

            <form onSubmit={handleSubmit}>

                <div className="input-group">
                    <label htmlFor="email"> Email </label>
                    <input 
                    onChange={(e)=>{setEmail(e.target.value)}}
                    type="email" id="email" name="email" placeholder="Enter email address" />
                </div>

                <div className="input-group">
                    <label htmlFor="password">Password </label>
                    <input 
                    onChange={(e)=>{setPassword(e.target.value)}}
                    type="password" id="password" name="password" placeholder="Enter password" />
                </div>

                <button className="button primary-button" > Login </button>
            </form>

            <p> Don't have an account? <Link to={"/register"} > Register</Link> </p>
        </div>
    </main>
  )
}

export default Login;

