export function CreateAddress({ token, id, street, city, province, country, postal_code }) {
    return fetch(`${import.meta.env.VITE_API_PATH}api/contacts/${id}/addresses`, {
        method: 'POST',
        headers: {
            'Authorization': `${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            street  ,
            city  ,
            province  ,
            country  ,
            postal_code  ,
        })
    });
}


export function GetAddressList({ token, id }) {
    return fetch(`${import.meta.env.VITE_API_PATH}api/contacts/${id}/addresses`, {
        method: 'GET',
        headers: {
            'Authorization': `${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }   
    });
}

export function GetAddress({ token, contactid, addressid }) {
    return fetch(`${import.meta.env.VITE_API_PATH}api/contacts/${contactid}/addresses/${addressid}`, {
        method: 'GET',
        headers: {
            'Authorization': `${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }   
    });
}


export function UpdateAddress({ token, contactid, addressid, street, city, province, country, postal_code }) {
    return fetch(`${import.meta.env.VITE_API_PATH}api/contacts/${contactid}/addresses/${addressid}`, {
        method: 'PUT',
        headers: {
            'Authorization': `${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify ({
            street  ,
            city  ,
            province  ,
            country  ,
            postal_code  ,
        })
    });
}
export function DeleteAddress({ token, contactid, addressid }) {
    return fetch(`${import.meta.env.VITE_API_PATH}api/contacts/${contactid}/addresses/${addressid}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }   
    });
}
// /api/contacts/:contactId/addresses/:addressId

// /api/contacts/:contactId/addresses/:addressId
