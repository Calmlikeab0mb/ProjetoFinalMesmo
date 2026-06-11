import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setemail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");


  const handlesubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    try {
      await login(email, password); 
      navigate("/home");
    } catch {
      setError("Email ou senha inválidos.");
    }
  };

  return (
    <div>
      <form onSubmit={handlesubmit}>
        <h1>Login</h1>
        {error && <p>{error}</p>}
        <input 
          type="email" 
          placeholder='Email' 
          value={email} 
          onChange={(e) => setemail(e.target.value)} 
        />
        <input 
          type="password" 
          placeholder="Senha" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type='submit'>Entrar</button>
      </form>
    </div>
  );
};