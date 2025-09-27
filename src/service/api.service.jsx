// import axios from "../service/api.customize"


// const loginAPI = (email, password) => {
//     const Url_Backend = "/api/auth/login";
//     return axios.post(Url_Backend, { email, password });
// }

// const createUserAPI = (id, fullName, email, address, phone) => {
//     const Url_Backend = "api/admin/users";

//     const data = {
//         Id: Id,
//         fullName: fullName,
//         email: email,
//         address: address,
//         phone: phone
//     }
//     return axios.get(Url_Backend, data);
// }


// const deleteUserAPI = (userId) => {
//     const Url_Backend = `/api/admin/users/${userId}`
//     return axios.delete(Url_Backend)

// }


// const fetchAllUserAPI = () => {
//     const Url_Backend = "api/admin/users";
//     return axios.get(Url_Backend)
// }



// // /api/admin/users /api/admin/users/8





// export {
//     loginAPI,
//     fetchAllUserAPI,
//     createUserAPI,
//     deleteUserAPI
// };





import axios from "../service/api.customize"

const loginAPI = (email, password) => {
    const Url_Backend = "/api/auth/login";
    return axios.post(Url_Backend, { email, password });
}

// Sửa lỗi trong createUserAPI
const createUserAPI = (id, fullName, email, address, phone) => {
    const Url_Backend = "/api/admin/users";
    
    const data = {
        id: id, // Sửa từ Id thành id
        fullName: fullName,
        email: email,
        address: address,
        phone: phone
    }
    return axios.post(Url_Backend, data); // Sửa từ get thành post
}

// Thêm updateUserAPI
const updateUserAPI = (userId, fullName, email, address, phone) => {
    const Url_Backend = `/api/admin/users/${userId}`;
    
    const data = {
        fullName: fullName,
        email: email,
        address: address,
        phone: phone
    }
    return axios.put(Url_Backend, data);
}

const deleteUserAPI = (userId) => {
    const Url_Backend = `/api/admin/users/${userId}`
    return axios.delete(Url_Backend)
}

const fetchAllUserAPI = () => {
    const Url_Backend = "/api/admin/users";
    return axios.get(Url_Backend)
}

export {
    loginAPI,
    fetchAllUserAPI,
    createUserAPI,
    updateUserAPI,
    deleteUserAPI
};