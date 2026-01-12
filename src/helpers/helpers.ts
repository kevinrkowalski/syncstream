const apiKey = import.meta.env.VITE_API_KEY;
const embyAddress = 'http://192.168.0.168:8096/';


const headers = new Headers();
headers.append('X-Emby-Token', apiKey);
headers.append('Content-Type', 'application/json');

export const getContent = async (endpoint: string) => {

    const url = embyAddress + endpoint

    const content = await fetch(url, {
        method: 'GET',
        headers: headers,
        mode: 'cors'
    });
    const response = await content.json()
    return response
}