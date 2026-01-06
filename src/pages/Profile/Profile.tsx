import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Profile.css";
import NavBar from "../../components/NavBar";

interface GitHubUser {
  login: string;
  avatar_url: string;
  name: string;
  bio: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string;
  visibility: string;
  language: string;
}

export default function Profile() {
  const { username } = useParams<{ username: string }>();
  const [userData, setUserData] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedRepo, setSelectedRepo] = useState<GitHubRepo | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  useEffect(() => {
    fetch(`https://api.github.com/users/${username}`)
      .then((response) => {
        if (!response.ok) throw new Error("Usuário não encontrado");
        return response.json();
      })
      .then((data) => {
        setUserData(data);
        setIsLoading(false);
      })
      .catch(() => {
        setError("Não foi possível carregar os dados");
        setIsLoading(false);
      });

    fetch(`https://api.github.com/users/${username}/repos`)
      .then((response) => response.json())
      .then((data) => setRepos(data))
      .catch(() => console.log("Erro ao buscar repositórios"));
  }, [username]);

  if (isLoading) return <p>Carregando perfil...</p>;
  if (error) return <p>{error}</p>;

  const totalPages = Math.ceil(repos.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedRepos = repos.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="profile-container">
      <div className="containerNavBar">
        <NavBar />
      </div>
      <h2 className="section-title">Informações do Perfil</h2>

      <div className="profile-card">
        <img
          src={userData?.avatar_url}
          alt="Avatar"
          className="profile-avatar"
        />

        <div className="profile-info">
          <p className="label">Nome</p>
          <p className="value">{userData?.name}</p>

          <p className="label">Bio</p>
          <p className="value">{userData?.bio}</p>
        </div>
      </div>

      <h2 className="section-title">Repositórios</h2>

      <div className="pagination">
        <span>
          {currentPage} de {totalPages}
        </span>

        <button
          onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          ←
        </button>

        <button
          onClick={() =>
            currentPage < totalPages && setCurrentPage(currentPage + 1)
          }
          disabled={currentPage === totalPages}
        >
          →
        </button>
      </div>

      <div className="repos-container">
        {paginatedRepos.map((repo) => (
          <div
            key={repo.id}
            className="repo-card"
            onClick={() => setSelectedRepo(repo)}
          >
            <h3 className="repo-title">{repo.name}</h3>

            <div className="repo-box">
              <p className="label">Link</p>
              <p className="value">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {repo.html_url}
                </a>
              </p>
            </div>

            <div className="repo-box">
              <p className="label">Descrição</p>
              <p className="value">{repo.description ?? "Sem descrição."}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedRepo && (
        <div className="modal-overlay" onClick={() => setSelectedRepo(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedRepo.name}</h2>

            <p>
              <strong>Privacidade:</strong> {selectedRepo.visibility}
            </p>

            <p>
              <strong>Link:</strong>{" "}
              <a
                href={selectedRepo.html_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {selectedRepo.html_url}
              </a>
            </p>

            <p>
              <strong>Descrição:</strong> <br />
              {selectedRepo.description ?? "Sem descrição"}
            </p>

            <p>
              <strong>Linguagem:</strong>{" "}
              {selectedRepo.language ?? "Não informada"}
            </p>

            <button
              className="modal-close"
              onClick={() => setSelectedRepo(null)}
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
