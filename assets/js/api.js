
async function fetchProfileData() {
    const response = await fetch('./data/profile.json')
    if (!response.ok) {
        throw new Error(`Não foi possível carregar o perfil: ${response.status}`)
    }

    const profileData = await response.json()
    return profileData
}
