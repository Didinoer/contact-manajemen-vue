import swal from "sweetalert2"

export const successalert = (message) =>{
    swal.fire({
        icon : 'success',
        title : 'success',
        text : message
    })
}

export const failalert = (message) =>{
    swal.fire({
        icon : 'error',
        title : 'fail',
        text : message
    })
}