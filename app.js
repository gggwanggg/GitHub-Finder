const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const messageContainer = document.getElementById('message-container');
const recentSearchesContainer = document.getElementById('recent-searches-container');
const recentSearchesList = document.getElementById('recent-searches-list');
const clearAllRecentBtn = document.getElementById('clear-all-recent');
const resultContainer = document.getElementById('result-container');
const profileCard = document.getElementById('profile-card');
const reposContainer = document.getElementById('repos-container');

const RECENT_SEARCHES_KEY = 'githubFinderRecentSearches';
const MAX_RECENT_SEARCHES = 5;

const profileAvatar = profileCard.querySelector('.profile-avatar');
const profileName = profileCard.querySelector('.profile-name');
const profileBio = profileCard.querySelector('.profile-bio');
const statFollowers = profileCard.querySelector('[data-stat="followers"]');
const statFollowing = profileCard.querySelector('[data-stat="following"]');
const statRepos = profileCard.querySelector('[data-stat="repos"]');
const profileDetails = profileCard.querySelector('.profile-details');
const reposList = reposContainer.querySelector('.repos-list');

const MESSAGES = {
  EMPTY_INPUT: '사용자명을 입력해주세요.',
  LOADING: '사용자 정보를 불러오는 중입니다...',
  NOT_FOUND: '존재하지 않는 사용자입니다.',
  RATE_LIMIT: '요청 횟수가 초과되었습니다. 잠시 후 다시 시도해주세요.',
  NETWORK: '네트워크 연결을 확인해 주세요.',
};

function getApiHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json',
  };

  // 향후 Personal Access Token 추가 시 아래 주석을 해제하세요.
  // const token = '';
  // if (token) {
  //   headers.Authorization = `Bearer ${token}`;
  // }

  return headers;
}

function createApiError(status) {
  const error = new Error(`GitHub API error: ${status}`);
  error.name = 'ApiError';
  error.status = status;
  return error;
}

function createNetworkError() {
  const error = new Error('Network error');
  error.name = 'NetworkError';
  return error;
}

function getErrorMessage(error) {
  if (!error) {
    return '';
  }

  if (error.name === 'NetworkError') {
    return MESSAGES.NETWORK;
  }

  if (error.status === 404) {
    return MESSAGES.NOT_FOUND;
  }

  if (error.status === 403) {
    return MESSAGES.RATE_LIMIT;
  }

  if (error.status >= 500) {
    return MESSAGES.NETWORK;
  }

  return MESSAGES.NETWORK;
}

async function fetchGithubApi(url) {
  if (!navigator.onLine) {
    throw createNetworkError();
  }

  let response;

  try {
    response = await fetch(url, { headers: getApiHeaders() });
  } catch {
    throw createNetworkError();
  }

  if (!response.ok) {
    throw createApiError(response.status);
  }

  return response.json();
}

async function getUserProfile(username) {
  return fetchGithubApi(
    `https://api.github.com/users/${encodeURIComponent(username)}`
  );
}

async function getUserRepos(username) {
  return fetchGithubApi(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=5`
  );
}

function setMessage(text, isLoading = false) {
  messageContainer.textContent = text;
  messageContainer.classList.toggle('is-loading', isLoading);
  messageContainer.classList.toggle('is-error', Boolean(text) && !isLoading);
}

function getRecentSearches() {
  try {
    const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item) => typeof item === 'string' && item.trim());
  } catch {
    return [];
  }
}

function saveRecentSearches(searches) {
  localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(searches));
}

function addRecentSearch(username) {
  const normalized = username.trim();
  if (!normalized) {
    return;
  }

  let searches = getRecentSearches();
  searches = searches.filter(
    (item) => item.toLowerCase() !== normalized.toLowerCase()
  );
  searches.unshift(normalized);

  if (searches.length > MAX_RECENT_SEARCHES) {
    searches = searches.slice(0, MAX_RECENT_SEARCHES);
  }

  saveRecentSearches(searches);
  renderRecentSearches();
}

function removeRecentSearch(username) {
  const normalized = username.trim().toLowerCase();
  const searches = getRecentSearches().filter(
    (item) => item.toLowerCase() !== normalized
  );
  saveRecentSearches(searches);
  renderRecentSearches();
}

function clearAllRecentSearches() {
  localStorage.removeItem(RECENT_SEARCHES_KEY);
  renderRecentSearches();
}

function renderRecentSearches() {
  const searches = getRecentSearches();
  recentSearchesList.innerHTML = '';

  if (!searches.length) {
    recentSearchesContainer.classList.add('hidden');
    return;
  }

  recentSearchesContainer.classList.remove('hidden');

  searches.forEach((username) => {
    const chip = document.createElement('li');
    chip.className = 'recent-chip';

    const chipBtn = document.createElement('button');
    chipBtn.type = 'button';
    chipBtn.className = 'recent-chip-btn';
    chipBtn.textContent = username;
    chipBtn.addEventListener('click', () => {
      searchInput.value = username;
      handleSearch();
    });

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'recent-chip-remove';
    removeBtn.setAttribute('aria-label', `${username} 삭제`);
    removeBtn.textContent = '×';
    removeBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      removeRecentSearch(username);
    });

    chip.append(chipBtn, removeBtn);
    recentSearchesList.appendChild(chip);
  });
}

function showResults() {
  resultContainer.classList.remove('hidden');
}

function hideResults() {
  resultContainer.classList.add('hidden');
}

function clearResults() {
  profileAvatar.removeAttribute('src');
  profileAvatar.alt = '';
  profileName.textContent = '';
  profileBio.textContent = '';
  statFollowers.textContent = '—';
  statFollowing.textContent = '—';
  statRepos.textContent = '—';
  profileDetails.innerHTML = '';
  profileDetails.classList.add('hidden');
  reposList.innerHTML = '';
}

function hasProfileField(value) {
  return value != null && String(value).trim() !== '';
}

function normalizeBlogUrl(blog) {
  const trimmed = blog.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function formatBlogLabel(blog) {
  return blog.trim().replace(/^https?:\/\//i, '').replace(/\/$/, '');
}

function createProfileDetailItem(icon, contentNode) {
  const item = document.createElement('li');
  item.className = 'profile-detail-item';

  const iconSpan = document.createElement('span');
  iconSpan.className = 'profile-detail-icon';
  iconSpan.setAttribute('aria-hidden', 'true');
  iconSpan.textContent = icon;

  const textSpan = document.createElement('span');
  textSpan.className = 'profile-detail-text';
  textSpan.appendChild(contentNode);

  item.append(iconSpan, textSpan);
  return item;
}

function renderProfileDetails(user) {
  profileDetails.innerHTML = '';
  const detailItems = [];

  if (hasProfileField(user.company)) {
    const companyText = document.createTextNode(user.company.trim());
    detailItems.push(createProfileDetailItem('🏢', companyText));
  }

  if (hasProfileField(user.location)) {
    const locationText = document.createTextNode(user.location.trim());
    detailItems.push(createProfileDetailItem('📍', locationText));
  }

  if (hasProfileField(user.blog)) {
    const blogLink = document.createElement('a');
    blogLink.href = normalizeBlogUrl(user.blog);
    blogLink.target = '_blank';
    blogLink.rel = 'noopener noreferrer';
    blogLink.textContent = formatBlogLabel(user.blog);
    detailItems.push(createProfileDetailItem('🔗', blogLink));
  }

  if (!detailItems.length) {
    profileDetails.classList.add('hidden');
    return;
  }

  profileDetails.classList.remove('hidden');
  detailItems.forEach((item) => profileDetails.appendChild(item));
}

function renderProfile(user) {
  profileAvatar.src = user.avatar_url;
  profileAvatar.alt = `${user.login} profile`;
  profileName.textContent = user.name || user.login;
  profileBio.textContent = user.bio || '소개글이 없습니다.';
  statFollowers.textContent = user.followers;
  statFollowing.textContent = user.following;
  statRepos.textContent = user.public_repos;
  renderProfileDetails(user);
}

function renderRepos(repos) {
  reposList.innerHTML = '';

  if (!repos.length) {
    const emptyItem = document.createElement('li');
    emptyItem.className = 'repo-item';
    emptyItem.textContent = '표시할 저장소가 없습니다.';
    reposList.appendChild(emptyItem);
    return;
  }

  repos.forEach((repo) => {
    const item = document.createElement('li');
    item.className = 'repo-item';

    const info = document.createElement('div');
    info.className = 'repo-info';

    const nameLink = document.createElement('a');
    nameLink.className = 'repo-name';
    nameLink.href = repo.html_url;
    nameLink.target = '_blank';
    nameLink.rel = 'noopener noreferrer';
    nameLink.textContent = repo.name;

    const desc = document.createElement('p');
    desc.className = 'repo-desc';
    desc.textContent = repo.description || '설명이 없습니다.';

    info.append(nameLink, desc);

    const meta = document.createElement('div');
    meta.className = 'repo-meta';

    const metaRow = document.createElement('div');
    metaRow.className = 'repo-meta-row';

    const stars = document.createElement('span');
    stars.className = 'repo-meta-item';
    stars.textContent = `★ ${repo.stargazers_count}`;

    const forks = document.createElement('span');
    forks.className = 'repo-meta-item';
    forks.textContent = `⑂ ${repo.forks_count}`;

    metaRow.append(stars, forks);

    const language = document.createElement('span');
    language.className = 'repo-language';
    language.textContent = repo.language || '—';

    meta.append(metaRow, language);
    item.append(info, meta);
    reposList.appendChild(item);
  });
}

async function searchUser() {
  const username = searchInput.value.trim();

  if (!username) {
    clearResults();
    hideResults();
    setMessage(MESSAGES.EMPTY_INPUT);
    return;
  }

  clearResults();
  hideResults();
  setMessage(MESSAGES.LOADING, true);

  let profile = null;
  let repos = null;
  let profileError = null;
  let reposError = null;

  try {
    try {
      profile = await getUserProfile(username);
    } catch (error) {
      profileError = error;
    }

    try {
      repos = await getUserRepos(username);
    } catch (error) {
      reposError = error;
    }

    if (!profile) {
      hideResults();
      setMessage(getErrorMessage(profileError));
      return;
    }

    renderProfile(profile);
    showResults();
    addRecentSearch(profile.login);

    if (repos) {
      renderRepos(repos);
      setMessage('');
      return;
    }

    renderRepos([]);

    if (reposError) {
      const reposMessage = getErrorMessage(reposError);
      if (reposMessage === MESSAGES.RATE_LIMIT || reposMessage === MESSAGES.NETWORK) {
        setMessage(reposMessage);
        return;
      }
    }

    setMessage('');
  } catch (error) {
    hideResults();
    clearResults();
    setMessage(getErrorMessage(error));
  }
}

function handleSearch(event) {
  if (event) {
    event.preventDefault();
  }

  searchUser().catch(() => {
    hideResults();
    setMessage(MESSAGES.NETWORK);
  });
}

searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    handleSearch(event);
  }
});

clearAllRecentBtn.addEventListener('click', clearAllRecentSearches);

function initRecentSearches() {
  renderRecentSearches();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initRecentSearches);
} else {
  initRecentSearches();
}
