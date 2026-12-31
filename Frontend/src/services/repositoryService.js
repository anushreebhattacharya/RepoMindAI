import api from "./api";

export const getRepositories = async () => {
    const response = await api.get("/repositories");
    return response.data.repositories;
};

export const getRepository = async (id) => {
    const response = await api.get(`/repositories/${id}`);
    return response.data.repository;
};

export const uploadRepository = async (file) => {
    const formData = new FormData();

    formData.append("repository", file);

    const response = await api.post(
        "/repositories/upload",
        formData
    );

    return response.data.repository;
};

export const deleteRepository = async (id) => {
    const response = await api.delete(`/repositories/${id}`);
    return response.data;
};