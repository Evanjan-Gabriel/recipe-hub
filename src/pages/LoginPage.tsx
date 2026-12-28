import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

function LoginPage(){

    //Gets the login action from the auth store
    const login = useAuthStore((state)=>state.login);

    //Navigation handling after login success
    const navigate = useNavigate();
    const location = useLocation();

    //Store the email and password entered by the user
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Stores validation error messages
    const [errors, setErrors] = useState({
        email: '',
        password: ''
    });

    // Gets the original page the user wanted to visit
    const from = (location.state as { 
        from?: { pathname?: string } } | null)
        ?.from?.pathname || '/add-recipe';

    //Handles form submission
    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>){
        event.preventDefault();

        // Creates an object to store validation errors
        const newErrors = {
            email: '',
            password: ''
        };

         // Validates the email field
        if (!email.trim()) {
            newErrors.email = 'Email address is required.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = 'Please enter a valid email address.';
        }
         // Validates the password field
        if (!password.trim()) {
            newErrors.password = 'Password is required.';
        } else if (password.length < 6) {
            newErrors.password = 'Password must contain at least 6 characters.';
        }

        // Updates the validation errors
        setErrors(newErrors);

        // Stops submission if validation errors exist
        if (newErrors.email || newErrors.password) {
            return;
        }

        // Logs the user in using the Zustand authentication store
        login(email.trim());

        // Clears the password from the component state
        setPassword('');

        // Redirects the user after successful login
        navigate(from, { replace: true });
    }

    return (
        <section className="page-section">
            <h1>Login to RecipeHub</h1>
            <p>Access your favorite recipes and manage your account.</p>

            <form noValidate className="recipe-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="email">Email Address</label>

                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                    />

                    {errors.email && (
                        <p id="email-error" className="form-error" role="alert">
                            {errors.email}
                        </p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password</label>

                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        aria-invalid={!!errors.password}
                        aria-describedby={errors.password ? 'password-error' : undefined}
                    />

                    {errors.password && (
                        <p id="password-error" className="form-error" role="alert">
                            {errors.password}
                        </p>
                    )}
                </div>

                <p>
                    Coursework login: use any valid email address and a password
                    containing at least 6 characters. Do not use a real password.
                </p>

                <button type="submit" className="submit-button">
                    Login
                </button>
            </form>
        </section>
    );
}

export default LoginPage;