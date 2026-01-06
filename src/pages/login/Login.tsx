import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import Logo from "../../assets/Logo.svg";

export default function Login() {
  const [userName, setUserName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!userName.trim()) {
      setError("Ops! Não conseguimos identificar sua conta");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`https://api.github.com/users/${userName}`);
      if (response.ok) {
        navigate(`/profile/${userName}`);
      } else {
        setError("Ops! Não conseguimos identificar sua conta");
      }
    } catch (err) {
      setError("Erro ao conectar com o servidor!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <div className="container">
          <div className="logoContainer">
            <img src={Logo} alt="logo" />
          </div>

          <div className="loginContainer">
            <h1>Entrar</h1>
            <form className="inputContainer" onSubmit={handleLogin}>
              <label htmlFor="userInput">Usuário</label>
              <input
                id="userInput"
                type="text"
                placeholder="Digite aqui seu usuário do GitHub"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                disabled={isLoading}
              />

              <button type="submit" disabled={isLoading}>
                Entrar
              </button>

              {error && <p className="errorMessage">{error}</p>}
            </form>
          </div>
        </div>
      )}
    </>
  );
}

function LoadingScreen() {
  return (
    <div className="loadingContainer">
      <div className="loadingLeft">
        <img src={Logo} alt="logo" className="loadingLogo" />
      </div>
      <div className="loadingRight">
        <div className="spinner"></div>
        <p>Carregando...</p>
      </div>
    </div>
  );
}
