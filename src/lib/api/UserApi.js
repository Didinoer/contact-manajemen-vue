export const UserRegister = async ({username, password, name}) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}api/users`, {
        method : "POST",
        headers :{
            'Content-Type' : 'application/json',
            'Accept'  : 'application/json',
        },
        body : JSON.stringify({
            username,
            name,
            password
        })
    })
} 

export const UserLogin = async ({username, password}) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}api/users/login`, {
        method : "POST",
        headers :{
            'Content-Type' : 'application/json',
            'Accept'  : 'application/json',
        },
        body : JSON.stringify({
            username,
            password
        })
    })
} 

export const GetUserData = async ({token}) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}api/users/current`, {
        method : "GET",
        headers :{
            'Content-Type' : 'application/json',
            'Accept'  : 'application/json',
            'Authorization': `${token}` 
        },
    })
}

export const UserUpdate = async ({token, name, password}) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}api/users/current`, {
        method : "PATCH",
        headers :{
            'Content-Type' : 'application/json',
            'Accept'  : 'application/json',
            'Authorization': `${token}` 
        },
        body : JSON.stringify({
            name,
            password
        })
    })
} 


export const UserLogout = async ({token}) => {
    return await fetch(`${import.meta.env.VITE_API_PATH}api/users/logout`, {
        method : "DELETE",
        headers :{
            'Content-Type' : 'application/json',
            'Accept'  : 'application/json',
            'Authorization': `${token}` 
        }
    })
} 


