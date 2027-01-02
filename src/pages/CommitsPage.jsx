import { useEffect } from "react";
import useFetch from "../hooks/useFetch"

function GithubCommits() {
    
    const username = "LubomuG";
    const repository = "team-2";

    const url = `https://api.github.com/repos/${username}/${repository}/commits?per_page=10`;


    
    const { data, isLoading, error } = useFetch(url);

    // console.log("Data:", data);
    // console.log("Error:", error);

    // useEffect(() => {
    //     console.log(data);
    // }, [data])
    

    return (
        <>
        <div className="hero" style={{ marginTop: "45px"}}>
            <h1 >Коміти проекту</h1>
            <p>{data ? data && data.length + " комітів " : "комітів не знайдено"}</p>
        </div>

            {data ? <section className="card">
                {data && data.map(commit => (
                        <details key={commit.sha} className="commit">
                            <summary>
                                {commit.commit.message}
                            </summary>

                            <h4>Автор: {commit.commit.author.name}</h4>

                            <p>Час пушу: {commit.commit.author.date}</p>

                            <a href={commit.html_url} target="_blank" rel="noreferrer">
                                View commit
                            </a>
                        </details>
                        ))}

                    </section> : 
            <div className="commit">Жодного коміту не знайдено</div>
        }
            
        </>
    );
}

export default GithubCommits;