const searchBox = document.querySelector('.search-box')
const userNameInput = document.getElementById('username-input')
const profileContainer = document.getElementById('profile-container')
const errorMsg = document.getElementById('error-msg')

searchBox.addEventListener('submit', getUsers)


async function getUsers(event) {
  event.preventDefault()

  const userName = userNameInput.value.trim()

  if (userName == "") {
    alert("Please enter username")
    userNameInput.value = ""
    return
  }


  try {
    errorMsg.classList.add("hidden")

    // General information
    const response = await fetch(`https://api.github.com/users/${userName}`)
    
    const data = await response.json()


    if (response.status === 404) {
      throw new Error("User not found!")
    }

    if(response.status === 403){
      throw new Error("Github API rate limit exceeded!")
    }


    // Repositories information
    const reposResponse = await fetch(`https://api.github.com/users/${userName}/repos?sort=updated&per_page=5`)


    const reposData = await reposResponse.json()  // returnns array of objects

    getUserInfo(data)

    showRepositories(reposData)


  } catch (error) {
    errorMsg.innerHTML = error.message
    userNameInput.value = ""
    errorMsg.classList.remove("hidden")
  }

}


function getUserInfo(info) {
  profileContainer.innerHTML = `
        <div class="profile-header">
            <img id="avatar" src="${info.avatar_url}" alt="Avatar" />
            <div class="profile-info">
              <h2 id="name">${info.name}</h2>
              <a id="username-link" href="${info.html_url}" target="_blank">@${info.login}</a>
              <p id="bio">${info.bio || "No bio available"}</p>
            </div>
          </div>

          <div class="stats">
            <div class="stat-box">
              <span class="stat-title">Repos</span>
              <span id="repos-count" class="stat-value">${info.public_repos}</span>
            </div>
            <div class="stat-box">
              <span class="stat-title">Followers</span>
              <span id="followers-count" class="stat-value">${info.followers}</span>
            </div>
            <div class="stat-box">
              <span class="stat-title">Following</span>
              <span id="following-count" class="stat-value">${info.following}</span>
            </div>
          </div>

          <div class="meta-info">
            <p id="location">📍 ${info.location || "Location not available"}</p>
            <p id="blog">🔗 ${info.blog || "Blog not available"}</p>
          </div>

          <h3>Latest Repositories</h3>
          <div id="repos-list" class="repos-list"></div>
    `
}


function showRepositories(repos) {
  const repositories = document.getElementById('repos-list')

  if (repos.length === 0) {
    repositories.innerHTML = '<p>No repositories found</p>'
    return
  }

  repos.forEach(repo => {
    repositories.innerHTML += `
        <div class="repo-card">
          <a href="${repo.html_url}" target="_blank">${repo.name}</a>
          <p>${repo.description || "No description available."}</p>
        </div>

  `
  });
}